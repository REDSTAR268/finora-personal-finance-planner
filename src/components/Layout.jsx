
import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import NotificationCenter from './NotificationCenter'
import Starfield from './Starfield'
import { navigationItems } from '../data/categories'

export default function Layout({
  budgets = [],
  goals = [],
  transactions = [],
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const allNavigationItems = [
    ...navigationItems,
    { name: 'Settings', path: '/settings' },
  ]

  return (
    <div className="app-shell relative isolate min-h-screen">
      <Starfield />

      <div className="relative z-10">
        <Sidebar />

        <div className="lg:pl-64">
          <div className="app-topbar flex items-center justify-between gap-3 border-b px-4 py-3 sm:px-7">
            <div className="min-w-0 flex-1">
              <Navbar onMenuClick={() => setMobileMenuOpen(true)} />
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <NotificationCenter
                budgets={budgets}
                goals={goals}
                transactions={transactions}
              />

              <NavLink
                to="/settings"
                aria-label="Settings"
                title="Settings"
                className={({ isActive }) =>
                  `app-icon-button flex h-11 w-11 items-center justify-center rounded-xl border text-lg transition ${
                    isActive
                      ? 'border-blue-200 bg-blue-50 text-blue-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`
                }
              >
                ⚙
              </NavLink>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <button
                type="button"
                aria-label="Close navigation"
                onClick={() => setMobileMenuOpen(false)}
                className="absolute inset-0 bg-slate-950/40"
              />

              <aside className="app-mobile-drawer absolute inset-y-0 left-0 w-72 overflow-y-auto p-5 shadow-xl">
                <div className="mb-8 flex items-center justify-between">
                  <h2 className="text-xl font-black text-slate-900">
                    Finora
                  </h2>

                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2 hover:bg-slate-100"
                    aria-label="Close menu"
                  >
                    ✕
                  </button>
                </div>

                <nav className="space-y-2">
                  {allNavigationItems.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/'}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `block rounded-xl px-4 py-3 text-sm font-semibold transition ${
                          isActive
                            ? 'bg-blue-600 text-white'
                            : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700'
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                  ))}
                </nav>
              </aside>
            </div>
          )}

          <main className="relative mx-auto max-w-[1600px] p-4 sm:p-7 lg:p-9">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
