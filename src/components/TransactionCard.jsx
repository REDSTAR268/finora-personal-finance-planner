
import { formatCurrency } from '../utils/calculations'
import { formatDate } from '../utils/date'

export default function TransactionCard({ transaction }) {
  const isIncome = transaction.type === 'income'

  return (
    <div className="flex items-center justify-between gap-3 py-4">
      <div className="flex min-w-0 items-center gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg ${
            isIncome
              ? 'bg-emerald-50 text-emerald-600'
              : 'bg-rose-50 text-rose-600'
          }`}
        >
          {isIncome ? '↙' : '↗'}
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-slate-800">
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

      <p
        className={`shrink-0 text-sm font-bold ${
          isIncome ? 'text-emerald-600' : 'text-rose-600'
        }`}
      >
        {isIncome ? '+' : '-'}
        {formatCurrency(transaction.amount)}
      </p>
    </div>
  )
}
