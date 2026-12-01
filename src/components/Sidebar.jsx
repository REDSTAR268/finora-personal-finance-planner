
import { NavLink } from 'react-router-dom'
import { navigationItems } from '../data/categories'
import FinoraLogo from './FinoraLogo'
import NavigationIcon from './NavigationIcon'

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-56 flex-col border-r border-slate-200 bg-white lg:flex">
      <NavLink
        to="/"
        end
        aria-label="Finora home"
        title="Go to Home"
        className="flex h-14 shrink-0 items-center gap-2.5 border-b border-slate-100 px-5 transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
      >
        <FinoraLogo className="h-8 w-8 shrink-0" />

        <div className="min-w-0">
          <h1 className="text-lg font-black tracking-tight text-slate-900">
            Finora
          </h1>
          <p className="text-[10px] leading-tight text-slate-400">
            Personal Finance
          </p>
        </div>
      </NavLink>

      <div className="px-3 pt-5">
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
          Workspace
        </p>

        <nav className="space-y-1.5">
          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex min-h-10 items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              <NavigationIcon
                name={item.icon}
                className="h-[18px] w-[18px] shrink-0"
              />
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-3">
        <div className="rounded-xl bg-blue-50 p-3">
          <div className="mb-1.5 text-lg text-blue-600">✦</div>

          <p className="text-xs font-bold text-slate-800">
            Stay on track
          </p>

          <p className="mt-1 text-[11px] leading-4 text-slate-500">
            Keep monitoring your spending and savings goals.
          </p>
        </div>

        <p className="mt-3 text-center text-[10px] text-slate-400">
          Finora © 2026
        </p>
      </div>
    </aside>
  )
}
