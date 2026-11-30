
import { NavLink } from 'react-router-dom'
import { navigationItems } from '../data/categories'

const icons = {
  dashboard: '▦',
  transactions: '⇄',
  budgets: '▤',
  savings: '◎',
  reports: '▥',
}

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex">
      <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-7">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white">
          F
        </div>
        <div>
          <h1 className="text-xl font-black tracking-tight text-slate-900">
            Finora
          </h1>
          <p className="text-xs text-slate-400">Personal Finance</p>
        </div>
      </div>

      <div className="px-5 pt-8">
        <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-slate-400">
          Workspace
        </p>

        <nav className="space-y-2">
          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              <span className="text-xl">{icons[item.icon]}</span>
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-5">
        <div className="rounded-2xl bg-blue-50 p-4">
          <div className="mb-2 text-xl">✦</div>
          <p className="text-sm font-bold text-slate-800">
            Stay on track
          </p>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Keep monitoring your spending and savings goals.
          </p>
        </div>

        <p className="mt-5 text-center text-xs text-slate-400">
          Finora © 2026
        </p>
      </div>
    </aside>
  )
}
