
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { NavLink, Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import NotificationCenter from './NotificationCenter'
import Starfield from './Starfield'
import FinoraLogo from './FinoraLogo'
import NavigationIcon from './NavigationIcon'
import { navigationItems } from '../data/categories'

export default function Layout({
  budgets = [],
  goals = [],
  transactions = [],
}) {
  const [mobileMenuMounted, setMobileMenuMounted] = useState(false)
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false)
  const closeTimer = useRef(null)

  const allNavigationItems = [
    ...navigationItems,
    { name: 'Settings', path: '/settings', icon: 'settings' },
  ]

  const openMobileMenu = () => {
    window.clearTimeout(closeTimer.current)
    setMobileMenuMounted(true)

    window.requestAnimationFrame(() => {
      setMobileMenuVisible(true)
    })
  }

  const closeMobileMenu = () => {
    setMobileMenuVisible(false)
    window.clearTimeout(closeTimer.current)

    closeTimer.current = window.setTimeout(() => {
      setMobileMenuMounted(false)
    }, 280)
  }

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && mobileMenuMounted) {
        closeMobileMenu()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.clearTimeout(closeTimer.current)
    }
  }, [mobileMenuMounted])

  useEffect(() => {
    if (!mobileMenuMounted) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [mobileMenuMounted])

  return (
    <div className="app-shell relative isolate min-h-screen">
      <Starfield />

      <div className="relative z-10">
        <Sidebar />

        <div className="lg:pl-56">
          <div className="app-topbar flex h-14 items-center justify-between gap-2 border-b px-3 sm:px-5">
            <div className="min-w-0 flex-1">
              <Navbar onMenuClick={openMobileMenu} />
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
                  `app-icon-button flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-200 ${
                    isActive
                      ? 'border-blue-200 bg-blue-50 text-blue-700'
                      : 'border-slate-200 bg-white text-slate-500 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600'
                  }`
                }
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
                  <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
                  <circle cx="15" cy="7" r="2" />
                  <circle cx="9" cy="17" r="2" />
                </svg>
              </NavLink>
            </div>
          </div>

          {mobileMenuMounted &&
            createPortal(
              <div className="fixed inset-0 z-[1100] lg:hidden">
                <button
                  type="button"
                  aria-label="Close navigation"
                  onClick={closeMobileMenu}
                  className={`finora-mobile-backdrop absolute inset-0 bg-slate-950/45 ${
                    mobileMenuVisible ? 'is-visible' : ''
                  }`}
                />

                <aside
                  role="dialog"
                  aria-label="Mobile navigation"
                  aria-modal="true"
                  className={`app-mobile-drawer finora-mobile-drawer absolute inset-y-0 left-0 flex w-[min(280px,85vw)] flex-col overflow-y-auto p-4 shadow-2xl ${
                    mobileMenuVisible ? 'is-visible' : ''
                  }`}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <FinoraLogo className="h-9 w-9" />

                      <div>
                        <h2 className="text-lg font-black text-slate-900">
                          Finora
                        </h2>
                        <p className="text-[10px] text-slate-400">
                          Personal Finance
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={closeMobileMenu}
                      className="rounded-lg px-3 py-2 text-slate-500 transition hover:bg-slate-100"
                      aria-label="Close menu"
                    >
                      ✕
                    </button>
                  </div>

                  <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    Workspace
                  </p>

                  <nav className="space-y-1.5">
                    {allNavigationItems.map((item) => (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/'}
                        onClick={closeMobileMenu}
                        className={({ isActive }) =>
                          `flex min-h-10 items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition ${
                            isActive
                              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                              : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700'
                          }`
                        }
                      >
                        <NavigationIcon
                          name={item.icon}
                          className="h-[18px] w-[18px] shrink-0"
                        />
                        {item.name}
                      </NavLink>
                    ))}
                  </nav>

                  <div className="mt-auto pt-6">
                    <div className="rounded-xl bg-blue-50 p-3">
                      <div className="mb-1.5 text-lg text-blue-600">✦</div>

                      <p className="text-xs font-bold text-slate-800">
                        Stay on track
                      </p>

                      <p className="mt-1 text-[11px] leading-4 text-slate-500">
                        Keep monitoring your spending and savings goals.
                      </p>
                    </div>

                    <p className="mt-4 text-center text-[10px] text-slate-400">
                      Finora © 2026
                    </p>
                  </div>
                </aside>
              </div>,
              document.body,
            )}

          <main className="relative mx-auto max-w-[1600px] p-4 sm:p-5 lg:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
