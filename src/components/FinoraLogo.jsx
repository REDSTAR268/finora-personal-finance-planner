
export default function FinoraLogo({ className = 'h-14 w-14' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Finora blue star logo"
    >
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="19"
        fill="#E8F2FF"
      />

      <path
        d="M32 9
           C35.5 21.5 42.5 28.5 55 32
           C42.5 35.5 35.5 42.5 32 55
           C28.5 42.5 21.5 35.5 9 32
           C21.5 28.5 28.5 21.5 32 9Z"
        fill="#2563EB"
      />
    </svg>
  )
}
