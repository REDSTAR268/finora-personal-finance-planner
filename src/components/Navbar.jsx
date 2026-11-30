
import { useLocation } from 'react-router-dom'
import { navigationItems } from '../data/categories'

export default function Navbar({ onMenuClick }) {
  const location = useLocation()

  const currentPage =
    location.pathname === '/settings'
      ? 'Settings'
      : navigationItems.find(
          (item) => item.path === location.pathname,
        )?.name || 'Dashboard'

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between bg-transparent px-4 sm:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-xl text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Open navigation"
        >
          ☰
        </button>

        <div>
          <p className="text-xs font-medium text-slate-400">
            Workspace / {currentPage}
          </p>
          <h2 className="text-lg font-bold text-slate-900">
            {currentPage}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-bold text-slate-800">My Account</p>
          <p className="text-xs text-slate-400">Personal workspace</p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
          U
        </div>
      </div>
    </header>
  )
}
