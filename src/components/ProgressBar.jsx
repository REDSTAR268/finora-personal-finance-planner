
export default function ProgressBar({
  value,
  color = 'bg-blue-600',
}) {
  const progress = Math.min(Math.max(Number(value) || 0, 0), 100)

  return (
    <div
      className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
      role="progressbar"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full transition-all duration-500 ${color}`}
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
