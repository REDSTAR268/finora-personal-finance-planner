
import { useState } from 'react'
import ProgressBar from '../components/ProgressBar'
import { formatCurrency } from '../utils/calculations'
import { formatDate } from '../utils/date'

const initialForm = {
  name: '',
  target: '',
  saved: '0',
  deadline: '',
}

export default function SavingsGoals({ goals, setGoals }) {
  const [form, setForm] = useState(initialForm)
  const [showForm, setShowForm] = useState(false)
  const [contributions, setContributions] = useState({})
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setError('')

    const target = Number(form.target)
    const saved = Number(form.saved)

    if (!form.name.trim()) {
      setError('Please enter a goal name.')
      return
    }

    if (!Number.isFinite(target) || target <= 0) {
      setError('The target must be greater than zero.')
      return
    }

    if (!Number.isFinite(saved) || saved < 0 || saved > target) {
      setError('Initial savings must be between zero and the target.')
      return
    }

    setGoals((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        name: form.name.trim(),
        target,
        saved,
        deadline: form.deadline,
      },
    ])

    setForm(initialForm)
    setShowForm(false)
  }

  function addContribution(goal) {
    const amount = Number(contributions[goal.id])

    if (!Number.isFinite(amount) || amount <= 0) {
      setError('Enter a contribution greater than zero.')
      return
    }

    setGoals((current) =>
      current.map((item) =>
        item.id === goal.id
          ? {
              ...item,
              saved: Math.min(
                Number(item.saved) + amount,
                Number(item.target),
              ),
            }
          : item,
      ),
    )

    setContributions((current) => ({
      ...current,
      [goal.id]: '',
    }))
    setError('')
  }

  function deleteGoal(id) {
    if (window.confirm('Delete this savings goal?')) {
      setGoals((current) => current.filter((goal) => goal.id !== id))
    }
  }

  const totalSaved = goals.reduce(
    (sum, goal) => sum + Number(goal.saved),
    0,
  )

  const totalTarget = goals.reduce(
    (sum, goal) => sum + Number(goal.target),
    0,
  )

  return (
    <div className="space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">Build your future</p>
          <h1 className="mt-1 text-3xl font-black text-slate-900">
            Savings Goals
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Set targets, save consistently and track your progress.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((open) => !open)}
          className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
        >
          {showForm ? 'Close Form' : '+ Create Goal'}
        </button>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total saved</p>
          <p className="mt-2 text-2xl font-black text-emerald-600">
            {formatCurrency(totalSaved)}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Combined targets</p>
          <p className="mt-2 text-2xl font-black text-slate-900">
            {formatCurrency(totalTarget)}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Active goals</p>
          <p className="mt-2 text-2xl font-black text-blue-600">
            {goals.length}
          </p>
        </div>
      </section>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white p-5 shadow-sm sm:p-7"
        >
          <h2 className="mb-5 font-bold text-slate-900">Create a savings goal</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold text-slate-600">
              Goal name
              <input
                value={form.name}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
                placeholder="e.g. New laptop"
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"
                required
              />
            </label>

            <label className="text-sm font-semibold text-slate-600">
              Target amount (NGN)
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={form.target}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    target: event.target.value,
                  }))
                }
                placeholder="Enter target"
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"
                required
              />
            </label>

            <label className="text-sm font-semibold text-slate-600">
              Already saved (NGN)
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.saved}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    saved: event.target.value,
                  }))
                }
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"
              />
            </label>

            <label className="text-sm font-semibold text-slate-600">
              Target date
              <input
                type="date"
                value={form.deadline}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    deadline: event.target.value,
                  }))
                }
                min={new Date().toISOString().slice(0, 10)}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"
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
            className="mt-5 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
          >
            Save Goal
          </button>
        </form>
      )}

      {error && !showForm && (
        <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-600">
          {error}
        </p>
      )}

      <section className="grid gap-5 md:grid-cols-2">
        {goals.map((goal) => {
          const target = Number(goal.target)
          const saved = Number(goal.saved)
          const percentage = target > 0 ? (saved / target) * 100 : 0
          const completed = saved >= target

          return (
            <article
              key={goal.id}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Savings goal
                  </p>
                  <h2 className="mt-1 text-xl font-black text-slate-900">
                    {goal.name}
                  </h2>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    completed
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'bg-blue-50 text-blue-600'
                  }`}
                >
                  {completed ? 'Completed' : 'In progress'}
                </span>
              </div>

              <div className="mt-7 flex items-end justify-between gap-3">
                <p className="text-2xl font-black text-slate-900">
                  {formatCurrency(saved)}
                </p>
                <p className="text-sm text-slate-400">
                  of {formatCurrency(target)}
                </p>
              </div>

              <div className="mt-4">
                <ProgressBar
                  value={percentage}
                  color="bg-emerald-500"
                />
              </div>

              <div className="mt-3 flex justify-between text-xs text-slate-400">
                <span>{Math.round(percentage)}% achieved</span>
                <span>{formatCurrency(Math.max(0, target - saved))} remaining</span>
              </div>

              {goal.deadline && (
                <p className="mt-4 text-xs text-slate-400">
                  Target date: {formatDate(goal.deadline, {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                  })}
                </p>
              )}

              {!completed && (
                <div className="mt-6 flex gap-2">
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="Contribution amount"
                    value={contributions[goal.id] || ''}
                    onChange={(event) =>
                      setContributions((current) => ({
                        ...current,
                        [goal.id]: event.target.value,
                      }))
                    }
                    className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    aria-label={`Contribution to ${goal.name}`}
                  />

                  <button
                    type="button"
                    onClick={() => addContribution(goal)}
                    className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
                  >
                    Add
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => deleteGoal(goal.id)}
                className="mt-5 text-xs font-bold text-rose-500 hover:text-rose-700"
              >
                Delete goal
              </button>
            </article>
          )
        })}
      </section>

      {goals.length === 0 && (
        <div className="rounded-2xl bg-white py-16 text-center shadow-sm">
          <p className="text-3xl">◎</p>
          <h2 className="mt-3 font-bold text-slate-800">No savings goals yet</h2>
          <p className="mt-1 text-sm text-slate-400">
            Create a goal to start tracking your savings.
          </p>
        </div>
      )}
    </div>
  )
}
