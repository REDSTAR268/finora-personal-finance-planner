
import { useMemo, useState } from 'react'
import { allCategories } from '../../data/categories'
import { formatCurrency } from '../../utils/calculations'
import { exportTransactionsCSV } from '../../utils/exportData'
import {
  formatDate,
  getLocalDateInputValue,
} from '../../utils/date'
const initialForm = {
  description: '',
  amount: '',
  category: 'Food',
  type: 'expense',
  date: getLocalDateInputValue(),
}

export default function Transactions({ transactions, setTransactions }) {
  const [form, setForm] = useState(initialForm)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')

  const filteredTransactions = useMemo(() => {
    return [...transactions]
      .filter((transaction) => {
        const matchesSearch =
          transaction.description.toLowerCase().includes(search.toLowerCase()) ||
          transaction.category.toLowerCase().includes(search.toLowerCase())

        const matchesType =
          filter === 'all' || transaction.type === filter

        return matchesSearch && matchesType
      })
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [transactions, search, filter])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!form.description.trim()) {
      setError('Please enter a transaction description.')
      return
    }

    if (!Number.isFinite(Number(form.amount)) || Number(form.amount) <= 0) {
      setError('Please enter an amount greater than zero.')
      return
    }

    const newTransaction = {
      ...form,
      id: crypto.randomUUID(),
      description: form.description.trim(),
      amount: Number(form.amount),
    }

    setTransactions((current) => [newTransaction, ...current])
    setForm(initialForm)
    setShowForm(false)
  }

  function deleteTransaction(id) {
    if (window.confirm('Delete this transaction?')) {
      setTransactions((current) =>
        current.filter((transaction) => transaction.id !== id),
      )
    }
  }

  const income = filteredTransactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0)

  const expenses = filteredTransactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0)

  return (
    <div className="space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">Money activity</p>
          <h1 className="mt-1 text-3xl font-black text-slate-900">
            Transactions
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Keep track of all your income and expenses.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => exportTransactionsCSV(filteredTransactions)}
            disabled={filteredTransactions.length === 0}
            className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ↓ Export CSV
          </button>

          <button
            type="button"
            onClick={() => setShowForm((open) => !open)}
            className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
          >
            {showForm ? 'Close Form' : '+ Add Transaction'}
          </button>
        </div>
      </section>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7"
        >
          <h2 className="mb-5 text-lg font-bold text-slate-900">
            New Transaction
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="text-sm font-semibold text-slate-600">
              Description
              <input
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="e.g. Monthly salary"
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                required
              />
            </label>

            <label className="text-sm font-semibold text-slate-600">
              Amount (NGN)
              <input
                name="amount"
                type="number"
                min="0.01"
                step="0.01"
                value={form.amount}
                onChange={handleChange}
                placeholder="0.00"
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                required
              />
            </label>

            <label className="text-sm font-semibold text-slate-600">
              Type
              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </label>

            <label className="text-sm font-semibold text-slate-600">
              Category
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                {allCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm font-semibold text-slate-600">
              Date
              <input
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                required
              />
            </label>
          </div>

          {error && (
            <p className="mt-4 text-sm font-semibold text-rose-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
          >
            Save Transaction
          </button>
        </form>
      )}

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-white p-5">
          <p className="text-sm text-slate-500">Filtered income</p>
          <p className="mt-2 text-2xl font-black text-emerald-600">
            {formatCurrency(income)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5">
          <p className="text-sm text-slate-500">Filtered expenses</p>
          <p className="mt-2 text-2xl font-black text-rose-600">
            {formatCurrency(expenses)}
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-3 md:flex-row">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search description or category..."
            className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
          />

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="all">All transactions</option>
            <option value="income">Income only</option>
            <option value="expense">Expenses only</option>
          </select>
        </div>

        <div className="mt-6 divide-y divide-slate-100">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl text-lg ${
                      transaction.type === 'income'
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-rose-50 text-rose-600'
                    }`}
                  >
                    {transaction.type === 'income' ? '↙' : '↗'}
                  </div>

                  <div>
                    <p className="font-bold text-slate-800">
                      {transaction.description}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {transaction.category} · {formatDate(transaction.date, {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <p
                    className={`font-bold ${
                      transaction.type === 'income'
                        ? 'text-emerald-600'
                        : 'text-rose-600'
                    }`}
                  >
                    {transaction.type === 'income' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </p>

                  <button
                    type="button"
                    onClick={() => deleteTransaction(transaction.id)}
                    className="rounded-lg px-3 py-2 text-xs font-bold text-rose-500 hover:bg-rose-50"
                    aria-label={`Delete ${transaction.description}`}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center">
              <p className="font-semibold text-slate-700">
                No matching transactions
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Try another search or add a new transaction.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
