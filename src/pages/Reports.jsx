
import { useMemo, useState } from 'react'
import {
  calculateTotals,
  calculateCategoryExpenses,
  formatCurrency,
} from '../utils/calculations'
import { formatDate } from '../utils/date'
import {
  exportTransactionsCSV,
  exportFinancialSummary,
} from '../utils/exportData'

export default function Reports({ transactions }) {
  const [period, setPeriod] = useState('all')

  const filteredTransactions = useMemo(() => {
    const now = new Date()

    return transactions.filter((transaction) => {
      if (period === 'all') return true

      const date = new Date(`${transaction.date}T00:00:00`)

      if (period === 'month') {
        return (
          date.getMonth() === now.getMonth() &&
          date.getFullYear() === now.getFullYear()
        )
      }

      if (period === 'year') {
        return date.getFullYear() === now.getFullYear()
      }

      return true
    })
  }, [transactions, period])

  const totals = calculateTotals(filteredTransactions)
  const categoryExpenses = calculateCategoryExpenses(filteredTransactions)

  const categories = Object.entries(categoryExpenses)
    .sort((a, b) => b[1] - a[1])

  const highestExpense = categories[0]

  const monthlyData = useMemo(() => {
    return Array.from({ length: 6 }, (_, index) => {
      const date = new Date()
      date.setDate(1)
      date.setMonth(date.getMonth() - (5 - index))

      const monthTransactions = transactions.filter((transaction) => {
        const transactionDate = new Date(`${transaction.date}T00:00:00`)

        return (
          transactionDate.getMonth() === date.getMonth() &&
          transactionDate.getFullYear() === date.getFullYear()
        )
      })

      const monthTotals = calculateTotals(monthTransactions)

      return {
        label: formatDate(date, { month: 'short' }),
        income: monthTotals.income,
        expenses: monthTotals.expenses,
      }
    })
  }, [transactions])

  const maxMonthlyValue = Math.max(
    1,
    ...monthlyData.flatMap((item) => [item.income, item.expenses]),
  )

  function handlePrint() {
    window.print()
  }

  return (
    <div className="space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center print:hidden">
        <div>
          <p className="text-sm font-medium text-blue-600">Financial insights</p>
          <h1 className="mt-1 text-3xl font-black text-slate-900">Reports</h1>
          <p className="mt-2 text-sm text-slate-500">
            Understand your income, expenses and financial activity.
          </p>
        </div>

        <select
          value={period}
          onChange={(event) => setPeriod(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600"
          aria-label="Report period"
        >
          <option value="all">All time</option>
          <option value="month">This month</option>
          <option value="year">This year</option>
        </select>
      </section>

      <section className="flex flex-wrap gap-3 print:hidden">
        <button
          type="button"
          onClick={() => exportFinancialSummary(filteredTransactions)}
          className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
        >
          ↓ Download Report CSV
        </button>

        <button
          type="button"
          onClick={() => exportTransactionsCSV(filteredTransactions)}
          className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
        >
          ↓ Export Transactions
        </button>

        <button
          type="button"
          onClick={handlePrint}
          className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
        >
          Print / Save as PDF
        </button>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total income</p>
          <p className="mt-2 text-2xl font-black text-emerald-600">
            {formatCurrency(totals.income)}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total expenses</p>
          <p className="mt-2 text-2xl font-black text-rose-600">
            {formatCurrency(totals.expenses)}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Net balance</p>
          <p className="mt-2 text-2xl font-black text-blue-600">
            {formatCurrency(totals.balance)}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Transactions</p>
          <p className="mt-2 text-2xl font-black text-slate-900">
            {filteredTransactions.length}
          </p>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <article className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
          <h2 className="font-bold text-slate-900">Income vs Expenses</h2>
          <p className="mt-1 text-xs text-slate-400">
            Your last six months of activity
          </p>

          <div className="mt-8 space-y-5">
            {monthlyData.map((month, index) => (
              <div key={`${month.label}-${index}`}>
                <p className="mb-2 text-xs font-bold text-slate-500">
                  {month.label}
                </p>

                {[
                  { label: 'Income', amount: month.income, color: 'bg-emerald-500' },
                  { label: 'Expenses', amount: month.expenses, color: 'bg-rose-500' },
                ].map((item) => (
                  <div key={item.label} className="mb-2 flex items-center gap-3">
                    <span className="w-16 text-xs text-slate-400">
                      {item.label}
                    </span>
                    <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{
                          width: `${(item.amount / maxMonthlyValue) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="w-20 text-right text-xs font-semibold text-slate-600">
                      {formatCurrency(item.amount)}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
          <h2 className="font-bold text-slate-900">Expenses by Category</h2>
          <p className="mt-1 text-xs text-slate-400">
            Where your money is going
          </p>

          {categories.length > 0 ? (
            <div className="mt-7 space-y-5">
              {categories.map(([category, amount]) => {
                const percentage =
                  totals.expenses > 0
                    ? (amount / totals.expenses) * 100
                    : 0

                return (
                  <div key={category}>
                    <div className="mb-2 flex justify-between gap-3">
                      <span className="text-sm font-semibold text-slate-700">
                        {category}
                      </span>
                      <span className="text-sm font-bold text-slate-800">
                        {formatCurrency(amount)}
                      </span>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-blue-600"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                    <p className="mt-1 text-right text-xs text-slate-400">
                      {percentage.toFixed(1)}%
                    </p>
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="py-16 text-center text-sm text-slate-400">
              No expense data available for this period.
            </p>
          )}
        </article>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="font-bold text-slate-900">Financial Summary</h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-400">Net savings</p>
            <p className="mt-2 text-xl font-black text-blue-600">
              {formatCurrency(totals.savings)}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-400">Largest expense category</p>
            <p className="mt-2 text-xl font-black text-slate-900">
              {highestExpense ? highestExpense[0] : 'No expenses yet'}
            </p>
            {highestExpense && (
              <p className="mt-1 text-xs text-slate-400">
                {formatCurrency(highestExpense[1])}
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
