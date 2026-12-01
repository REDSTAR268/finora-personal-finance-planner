
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { calculateBudgetProgress } from '../utils/calculations'

export default function NotificationCenter({
  budgets = [],
  goals = [],
  transactions = [],
}) {
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)
  const closeTimer = useRef(null)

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

  const openPanel = () => {
    window.clearTimeout(closeTimer.current)
    setMounted(true)

    window.requestAnimationFrame(() => {
      setVisible(true)
    })
  }

  const closePanel = () => {
    setVisible(false)

    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => {
      setMounted(false)
    }, 240)
  }

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && mounted) {
        closePanel()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.clearTimeout(closeTimer.current)
    }
  }, [mounted])

  return (
    <>
      <button
        type="button"
        onClick={mounted ? closePanel : openPanel}
        aria-label={`Notifications: ${notifications.length}`}
        aria-expanded={mounted}
        className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-xl text-slate-600 transition hover:bg-slate-50"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-[18px] w-[18px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
          <path d="M10 21h4" />
        </svg>

        {notifications.length > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
            {notifications.length}
          </span>
        )}
      </button>

      {mounted &&
        createPortal(
          <div className="fixed inset-0 z-[1000]">
            <button
              type="button"
              aria-label="Close notifications"
              onClick={closePanel}
              className={`finora-notification-backdrop absolute inset-0 bg-slate-950/20 ${
                visible ? 'is-visible' : ''
              }`}
            />

            <section
              role="dialog"
              aria-label="Notifications"
              aria-modal="true"
              className={`finora-notification-panel absolute right-4 top-16 w-[min(360px,calc(100vw-2rem))] rounded-2xl border border-slate-100 bg-white p-4 shadow-2xl ${
                visible ? 'is-visible' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-slate-900">
                  Notifications
                </h2>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400">
                    {notifications.length} alerts
                  </span>

                  <button
                    type="button"
                    onClick={closePanel}
                    aria-label="Close notifications"
                    className="rounded-lg px-2 py-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="mt-4 max-h-[min(65vh,420px)] space-y-3 overflow-y-auto">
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
          </div>,
          document.body,
        )}
    </>
  )
}
