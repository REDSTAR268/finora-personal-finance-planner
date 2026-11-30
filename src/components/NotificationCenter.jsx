
import { useMemo, useState } from 'react'
import { calculateBudgetProgress } from '../utils/calculations'

export default function NotificationCenter({ budgets = [], goals = [], transactions = [] }) {
  const [open, setOpen] = useState(false)

  const notifications = useMemo(() => {
    const messages = []

    budgets.forEach((budget) => {
      const progress = calculateBudgetProgress(budget, transactions)

      if (progress.exceeded) {
        messages.push({
          id: `budget-${budget.id}`,
          title: `${budget.category} budget exceeded`,
          description: 'Your spending has gone beyond this budget limit.',
          type: 'warning',
        })
      } else if (progress.percentage >= 80) {
        messages.push({
          id: `budget-${budget.id}`,
          title: `${budget.category} budget is nearly used`,
          description: `${Math.round(progress.percentage)}% of this budget has been used.`,
          type: 'info',
        })
      }
    })

    goals.forEach((goal) => {
      const percentage =
        Number(goal.target) > 0
          ? (Number(goal.saved) / Number(goal.target)) * 100
          : 0

      if (percentage >= 100) {
        messages.push({
          id: `goal-${goal.id}`,
          title: `${goal.name} completed`,
          description: 'Congratulations! You reached your savings target.',
          type: 'success',
        })
      } else if (percentage >= 75) {
        messages.push({
          id: `goal-${goal.id}`,
          title: `${goal.name} is almost complete`,
          description: `${Math.round(percentage)}% of your savings target reached.`,
          type: 'info',
        })
      }
    })

    return messages
  }, [budgets, goals, transactions])

  const styles = {
    warning: 'bg-rose-50 text-rose-700',
    info: 'bg-blue-50 text-blue-700',
    success: 'bg-emerald-50 text-emerald-700',
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={`Notifications: ${notifications.length}`}
        aria-expanded={open}
        className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-xl text-slate-600 transition hover:bg-slate-50"
      >
        ♧
        {notifications.length > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
            {notifications.length}
          </span>
        )}
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close notifications"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />

          <section className="absolute right-0 z-50 mt-3 w-[min(340px,calc(100vw-2rem))] rounded-2xl border border-slate-100 bg-white p-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900">Notifications</h2>
              <span className="text-xs text-slate-400">
                {notifications.length} alerts
              </span>
            </div>

            <div className="mt-4 max-h-80 space-y-3 overflow-y-auto">
              {notifications.length > 0 ? (
                notifications.map((notification) => (
                  <article
                    key={notification.id}
                    className={`rounded-xl p-3 ${styles[notification.type]}`}
                  >
                    <p className="text-sm font-bold">
                      {notification.title}
                    </p>
                    <p className="mt-1 text-xs opacity-80">
                      {notification.description}
                    </p>
                  </article>
                ))
              ) : (
                <div className="py-8 text-center">
                  <p className="text-2xl">✓</p>
                  <p className="mt-2 text-sm font-semibold text-slate-700">
                    You're all caught up
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    No budget or savings alerts right now.
                  </p>
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  )
}
