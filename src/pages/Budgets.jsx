
import { useState } from 'react'
import { expenseCategories } from '../data/categories'
import {
  calculateBudgetProgress,
  formatCurrency,
} from '../utils/calculations'
import ProgressBar from '../components/ProgressBar'

const initialForm = {
  category: 'Food',
  limit: '',
}

export default function Budgets({ budgets, setBudgets, transactions }) {
  const [form, setForm] = useState(initialForm)
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!Number.isFinite(Number(form.limit)) || Number(form.limit) <= 0) {
      setError('Please enter a budget greater than zero.')
      return
    }

    if (budgets.some((budget) => budget.category === form.category)) {
      setError('A budget for this category already exists.')
      return
    }

    setBudgets((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        category: form.category,
        limit: Number(form.limit),
      },
    ])

    setForm(initialForm)
    setShowForm(false)
  }

  function deleteBudget(id) {
    if (window.confirm('Delete this budget?')) {
      setBudgets((current) =>
        current.filter((budget) => budget.id !== id),
      )
    }
  }

  const availableCategories = expenseCategories.filter(
    (category) =>
      !budgets.some((budget) => budget.category === category),
  )

  const totalLimit = budgets.reduce(
    (sum, budget) => sum + Number(budget.limit),
    0,
  )

  const totalSpent = budgets.reduce(
    (sum, budget) =>
      sum + calculateBudgetProgress(budget, transactions).spent,
    0,
  )

  return (
    <div className="space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">Spending control</p>
          <h1 className="mt-1 text-3xl font-black text-slate-900">
            Budget Management
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Set limits and monitor your monthly spending.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((open) => !open)}
          className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
        >
          {showForm ? 'Close Form' : '+ Create Budget'}
        </button>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total monthly budget</p>
          <p className="mt-2 text-2xl font-black text-slate-900">
            {formatCurrency(totalLimit)}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Spent across budget categories</p>
          <p className="mt-2 text-2xl font-black text-rose-600">
            {formatCurrency(totalSpent)}
          </p>
        </div>
      </section>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white p-5 shadow-sm sm:p-7"
        >
          <h2 className="mb-5 font-bold text-slate-900">Create a monthly budget</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold text-slate-600">
              Expense category
              <select
                value={form.category}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    category: event.target.value,
                  }))
                }
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3"
                disabled={availableCategories.length === 0}
              >
                {availableCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm font-semibold text-slate-600">
              Monthly spending limit (NGN)
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={form.limit}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    limit: event.target.value,
                  }))
                }
                placeholder="Enter amount"
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"
                required
              />
            </label>
          </div>

          {error && (
            <p className="mt-3 text-sm font-semibold text-rose-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={availableCategories.length === 0}
            className="mt-5 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Save Budget
          </button>
        </form>
      )}

      {availableCategories.length === 0 && budgets.length > 0 && (
        <p className="rounded-xl bg-blue-50 p-4 text-sm text-blue-700">
          You've created budgets for all available expense categories.
        </p>
      )}

      <section className="grid gap-5 md:grid-cols-2">
        {budgets.map((budget) => {
          const progress = calculateBudgetProgress(budget, transactions)

          return (
            <article
              key={budget.id}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Monthly budget
                  </p>
                  <h2 className="mt-1 text-xl font-black text-slate-900">
                    {budget.category}
                  </h2>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    progress.exceeded
                      ? 'bg-rose-100 text-rose-600'
                      : 'bg-emerald-50 text-emerald-600'
                  }`}
                >
                  {progress.exceeded ? 'Over budget' : 'On track'}
                </span>
              </div>

              <div className="mt-7 flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-400">Amount spent</p>
                  <p className="mt-1 text-2xl font-black text-slate-900">
                    {formatCurrency(progress.spent)}
                  </p>
                </div>

                <p className="text-sm text-slate-500">
                  of {formatCurrency(budget.limit)}
                </p>
              </div>

              <div className="mt-4">
                <ProgressBar
                  value={progress.percentage}
                  color={
                    progress.exceeded ? 'bg-rose-500' : 'bg-blue-600'
                  }
                />
              </div>

              <div className="mt-3 flex justify-between text-xs text-slate-400">
                <span>{Math.round((progress.spent / budget.limit) * 100)}% used</span>
                <span>
                  {progress.remaining >= 0
                    ? `${formatCurrency(progress.remaining)} left`
                    : `${formatCurrency(Math.abs(progress.remaining))} over`}
                </span>
              </div>

              <button
                type="button"
                onClick={() => deleteBudget(budget.id)}
                className="mt-6 text-xs font-bold text-rose-500 hover:text-rose-700"
              >
                Delete budget
              </button>
            </article>
          )
        })}
      </section>

      {budgets.length === 0 && (
        <div className="rounded-2xl bg-white py-16 text-center shadow-sm">
          <p className="text-3xl">▤</p>
          <h2 className="mt-3 font-bold text-slate-800">No budgets yet</h2>
          <p className="mt-1 text-sm text-slate-400">
            Create a budget to start monitoring your spending.
          </p>
        </div>
      )}
    </div>
  )
}
