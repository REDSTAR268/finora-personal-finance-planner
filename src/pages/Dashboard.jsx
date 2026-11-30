
import SummaryCard from '../components/SummaryCard'
import TransactionCard from '../components/TransactionCard'
import ProgressBar from '../components/ProgressBar'
import { formatDate } from '../utils/date'
import {
  calculateMonthlyTotals,
  calculateBudgetProgress,
  formatCurrency,
} from '../utils/calculations'

export default function Dashboard({
  transactions,
  budgets,
  goals,
}) {
  const totals = calculateMonthlyTotals(transactions)

  const recentTransactions = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)

  const totalSaved = goals.reduce(
    (total, goal) => total + Number(goal.saved),
    0,
  )

  const totalTargets = goals.reduce(
    (total, goal) => total + Number(goal.target),
    0,
  )

  const savingsProgress =
    totalTargets > 0 ? (totalSaved / totalTargets) * 100 : 0

  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">
            Financial overview
          </p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            Welcome to Finora
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Here's what's happening with your money this month.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600">
          {formatDate(new Date(), {
            month: 'long',
            year: 'numeric',
          })}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Monthly Income"
          amount={formatCurrency(totals.income)}
          icon="↙"
          color="green"
          description="Income received this month"
        />

        <SummaryCard
          title="Monthly Expenses"
          amount={formatCurrency(totals.expenses)}
          icon="↗"
          color="red"
          description="Money spent this month"
        />

        <SummaryCard
          title="Available Balance"
          amount={formatCurrency(totals.balance)}
          icon="◈"
          color="blue"
          description="Income minus expenses this month"
        />

        <SummaryCard
          title="Monthly Savings"
          amount={formatCurrency(totals.savings)}
          icon="◎"
          color="purple"
          description="Your remaining monthly income"
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm xl:col-span-2 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-900">
                Recent Transactions
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Your latest financial activity
              </p>
            </div>

            <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-600">
              {transactions.length} total
            </span>
          </div>

          <div className="mt-4 divide-y divide-slate-100">
            {recentTransactions.length > 0 ? (
              recentTransactions.map((transaction) => (
                <TransactionCard
                  key={transaction.id}
                  transaction={transaction}
                />
              ))
            ) : (
              <div className="py-12 text-center">
                <p className="text-3xl">▤</p>
                <p className="mt-3 font-semibold text-slate-700">
                  No transactions yet
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Your financial activity will appear here.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="font-bold text-slate-900">Savings Progress</h2>
          <p className="mt-1 text-xs text-slate-400">
            Progress across all your goals
          </p>

          <div className="mt-7">
            <div className="flex items-end justify-between">
              <span className="text-2xl font-black text-slate-900">
                {Math.round(savingsProgress)}%
              </span>
              <span className="text-xs text-slate-400">
                {formatCurrency(totalSaved)} saved
              </span>
            </div>

            <div className="mt-3">
              <ProgressBar value={savingsProgress} color="bg-emerald-500" />
            </div>

            <p className="mt-3 text-xs text-slate-400">
              Target: {formatCurrency(totalTargets)}
            </p>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-5">
            <p className="text-sm font-bold text-slate-800">
              {goals.length} active savings goals
            </p>

            {goals.slice(0, 3).map((goal) => (
              <div key={goal.id} className="mt-4">
                <div className="mb-2 flex justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-600">
                    {goal.name}
                  </span>
                  <span className="text-slate-400">
                    {Math.round(
                      Number(goal.target) > 0
                        ? (Number(goal.saved) / Number(goal.target)) * 100
                        : 0,
                    )}%
                  </span>
                </div>
                <ProgressBar
                  value={
                    Number(goal.target) > 0
                      ? (Number(goal.saved) / Number(goal.target)) * 100
                      : 0
                  }
                  color="bg-blue-600"
                />
              </div>
            ))}

            {goals.length === 0 && (
              <p className="mt-3 text-xs text-slate-400">
                Create your first savings goal to see progress here.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5">
          <h2 className="font-bold text-slate-900">Budget Overview</h2>
          <p className="mt-1 text-xs text-slate-400">
            How much of your monthly budget you've used
          </p>
        </div>

        {budgets.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {budgets.map((budget) => {
              const progress = calculateBudgetProgress(
                budget,
                transactions,
              )

              return (
                <div
                  key={budget.id}
                  className="rounded-xl bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-bold text-slate-800">
                      {budget.category}
                    </p>
                    {progress.exceeded && (
                      <span className="rounded-full bg-rose-100 px-2 py-1 text-[10px] font-bold text-rose-600">
                        Exceeded
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm text-slate-500">
                    {formatCurrency(progress.spent)} spent of{' '}
                    {formatCurrency(budget.limit)}
                  </p>

                  <div className="mt-3">
                    <ProgressBar
                      value={progress.percentage}
                      color={
                        progress.exceeded
                          ? 'bg-rose-500'
                          : 'bg-blue-600'
                      }
                    />
                  </div>

                  <p className="mt-2 text-xs text-slate-400">
                    {progress.remaining >= 0
                      ? `${formatCurrency(progress.remaining)} remaining`
                      : `${formatCurrency(Math.abs(progress.remaining))} over budget`}
                  </p>
                </div>
              )
            })}
          </div>
        ) : (
          <p className="py-8 text-center text-sm text-slate-400">
            No budgets created yet.
          </p>
        )}
      </section>
    </div>
  )
}
