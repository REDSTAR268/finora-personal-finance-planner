
import { useLocation } from 'react-router-dom'
import { navigationItems } from '../data/categories'

export default function Navbar({ onMenuClick }) {
  const location = useLocation()

  const currentPage =
    location.pathname === '/settings'
      ? 'Settings'
      : navigationItems.find(
          (item) => item.path === location.pathname,
        )?.name || 'Home'

  return (
    <header className="flex h-14 min-w-0 items-center justify-between gap-3 bg-transparent">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 lg:hidden"
          aria-label="Open navigation"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div className="min-w-0">
          <p className="hidden text-[10px] font-medium text-slate-400 sm:block">
            Workspace / {currentPage}
          </p>

          <h2 className="truncate text-base font-bold text-slate-900">
            {currentPage}
          </h2>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-xs font-bold text-slate-800">My Account</p>
          <p className="text-[10px] text-slate-400">Personal workspace</p>
        </div>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
          U
        </div>
      </div>
    </header>
  )
}
