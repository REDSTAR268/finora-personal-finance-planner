
import { Link } from 'react-router-dom'
import FinoraLogo from '../components/FinoraLogo'

const features = [
  {
    icon: '⇄',
    title: 'Transactions',
    description: 'Record your income and expenses and understand where your money goes.',
    path: '/transactions',
    color: 'blue',
  },
  {
    icon: '▤',
    title: 'Budgets',
    description: 'Set spending limits and keep track of your monthly expenses.',
    path: '/budgets',
    color: 'purple',
  },
  {
    icon: '◎',
    title: 'Savings Goals',
    description: 'Create savings targets and monitor your progress.',
    path: '/savings-goals',
    color: 'green',
  },
  {
    icon: '▥',
    title: 'Reports',
    description: 'Understand your financial activity through clear reports.',
    path: '/reports',
    color: 'orange',
  },
]

const steps = [
  {
    number: '01',
    title: 'Record your money',
    description: 'Add your income and expenses to keep your records organized.',
  },
  {
    number: '02',
    title: 'Plan your budget',
    description: 'Set limits for different spending categories.',
  },
  {
    number: '03',
    title: 'Track your progress',
    description: 'Review your reports and work towards your savings goals.',
  },
]

const featureColors = {
  blue: 'bg-blue-50 text-blue-600 ring-blue-100 [[data-theme="dark"]_&]:!bg-blue-500/15 [[data-theme="dark"]_&]:!text-blue-300 [[data-theme="dark"]_&]:!ring-blue-400/20',
  purple: 'bg-purple-50 text-purple-600 ring-purple-100 [[data-theme="dark"]_&]:!bg-purple-500/15 [[data-theme="dark"]_&]:!text-purple-300 [[data-theme="dark"]_&]:!ring-purple-400/20',
  green: 'bg-emerald-50 text-emerald-600 ring-emerald-100 [[data-theme="dark"]_&]:!bg-emerald-500/15 [[data-theme="dark"]_&]:!text-emerald-300 [[data-theme="dark"]_&]:!ring-emerald-400/20',
  orange: 'bg-orange-50 text-orange-600 ring-orange-100 [[data-theme="dark"]_&]:!bg-orange-500/15 [[data-theme="dark"]_&]:!text-orange-300 [[data-theme="dark"]_&]:!ring-orange-400/20',
}

const darkSurface =
  '[[data-theme="dark"]_&]:!border-[#263b5c] [[data-theme="dark"]_&]:!bg-[#101f3c]'

const darkText = '[[data-theme="dark"]_&]:!text-[#f5f7ff]'

const darkMuted = '[[data-theme="dark"]_&]:!text-[#a5b4ce]'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-transparent text-slate-900 [[data-theme='dark']_&]:!text-[#f5f7ff]">

      {/* HERO */}
      <section className="relative isolate overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 px-6 py-14 transition-colors duration-300 sm:px-10 lg:px-14 lg:py-20 [[data-theme='dark']_&]:!border-[#263b5c] [[data-theme='dark']_&]:!from-[#101f3c] [[data-theme='dark']_&]:!via-[#122747] [[data-theme='dark']_&]:!to-[#0b1a32]">

        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border border-blue-200/60 [[data-theme='dark']_&]:!border-blue-400/20" />
        <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-blue-200/50 [[data-theme='dark']_&]:!border-blue-400/20" />

        <div className="relative grid items-center gap-14 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-[11px] font-extrabold tracking-[0.13em] text-blue-700 shadow-sm [[data-theme='dark']_&]:!border-blue-400/20 [[data-theme='dark']_&]:!bg-blue-500/10 [[data-theme='dark']_&]:!text-blue-300">
              <span className="text-base">✦</span>
              SMART FINANCE. BETTER FUTURE.
            </div>

            <h1 className={`max-w-2xl text-4xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl ${darkText}`}>
              Take control of your money with{' '}
              <span className="text-blue-600 [[data-theme='dark']_&]:!text-blue-400">
                Finora.
              </span>
            </h1>

            <p className={`mt-6 max-w-xl text-sm leading-8 text-slate-600 sm:text-base ${darkMuted}`}>
              Finora helps you organize your personal finances. Track your
              spending, manage budgets, monitor savings goals, and understand
              your money — all in one place.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/dashboard"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition duration-200 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
              >
                Explore Dashboard
                <span className="text-lg">→</span>
              </Link>

              <a
                href="#finora-features"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-blue-200 bg-white px-6 text-sm font-bold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50 [[data-theme='dark']_&]:!border-blue-400/30 [[data-theme='dark']_&]:!bg-[#172b49] [[data-theme='dark']_&]:!text-blue-300 [[data-theme='dark']_&]:hover:!bg-[#203b62]"
              >
                Discover Features
              </a>
            </div>

            <div className={`mt-8 flex flex-wrap gap-x-5 gap-y-3 text-xs font-semibold text-slate-600 ${darkMuted}`}>
              <span>✓ Easy to use</span>
              <span>✦ Organized finances</span>
              <span>↗ Track your progress</span>
            </div>
          </div>

          {/* FINANCIAL DASHBOARD ILLUSTRATION */}
          <div className="relative mx-auto w-full max-w-md py-8">
            <div className="absolute inset-8 rounded-full bg-blue-300/30 blur-3xl [[data-theme='dark']_&]:!bg-blue-500/15" />

            <div className={`relative rotate-[-2deg] rounded-3xl border border-blue-100 bg-white p-6 shadow-2xl shadow-blue-900/10 sm:p-8 ${darkSurface}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-400">
                    Financial overview
                  </p>
                  <p className={`mt-1 text-sm font-bold text-slate-800 ${darkText}`}>
                    Your finances
                  </p>
                </div>

                <span className="rounded-lg bg-blue-50 px-3 py-2 text-[10px] font-bold text-blue-700 [[data-theme='dark']_&]:!bg-blue-500/15 [[data-theme='dark']_&]:!text-blue-300">
                  THIS MONTH
                </span>
              </div>

              <div className="mt-8">
                <p className="text-xs font-medium text-slate-400">
                  Total balance
                </p>
                <p className={`mt-2 text-4xl font-black tracking-tight text-slate-900 ${darkText}`}>
                  ₦ 245,800
                </p>
                <p className="mt-2 text-xs font-bold text-emerald-600 [[data-theme='dark']_&]:!text-emerald-400">
                  ↗ Financial overview
                </p>
              </div>

              <div className="mt-9 flex h-36 items-end justify-between gap-3 border-b border-slate-100 pb-4 [[data-theme='dark']_&]:!border-slate-700">
                {[38, 56, 45, 72, 62, 88, 100].map((height, index) => (
                  <div key={index} className="flex h-full flex-1 items-end">
                    <div
                      style={{ height: `${height}%` }}
                      className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 to-sky-400 transition-all duration-300 hover:from-blue-700"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-3 flex justify-between text-[10px] font-medium text-slate-400">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </div>

            <div className="absolute -bottom-1 -right-2 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-blue-900/10 sm:-right-5 [[data-theme='dark']_&]:!border-[#263b5c] [[data-theme='dark']_&]:!bg-[#152b50]">
              <FinoraLogo className="h-12 w-12" />
              <div>
                <p className={`text-sm font-black text-slate-900 ${darkText}`}>
                  Finora
                </p>
                <p className={`mt-1 text-[11px] text-slate-500 ${darkMuted}`}>
                  Plan. Track. Grow.
                </p>
              </div>
            </div>

            <div className="absolute -left-4 top-5 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-white text-xl text-blue-600 shadow-lg sm:-left-8 [[data-theme='dark']_&]:!border-[#263b5c] [[data-theme='dark']_&]:!bg-[#152b50] [[data-theme='dark']_&]:!text-blue-300">
              ✦
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="finora-features" className="scroll-mt-24 py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-[11px] font-extrabold tracking-[0.16em] text-blue-600 [[data-theme='dark']_&]:!text-blue-400">
            WHAT YOU CAN DO
          </span>

          <h2 className={`mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl ${darkText}`}>
            Everything you need to manage your money
          </h2>

          <p className={`mt-4 text-sm leading-7 text-slate-500 ${darkMuted}`}>
            Finora brings your everyday financial activities together in one
            organized workspace.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <Link
              to={feature.path}
              key={feature.title}
              className={`group rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 [[data-theme='dark']_&]:hover:!border-blue-400/40 [[data-theme='dark']_&]:hover:!bg-[#152b50] ${darkSurface}`}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl font-bold ring-1 ${featureColors[feature.color]}`}
              >
                {feature.icon}
              </div>

              <h3 className={`mt-6 text-base font-extrabold text-slate-900 ${darkText}`}>
                {feature.title}
              </h3>

              <p className={`mt-3 text-xs leading-7 text-slate-500 ${darkMuted}`}>
                {feature.description}
              </p>

              <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-blue-600 transition group-hover:gap-3 [[data-theme='dark']_&]:!text-blue-400">
                Explore feature <span>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="grid items-center gap-10 rounded-3xl border border-blue-100 bg-blue-50/70 px-6 py-12 transition-colors duration-300 sm:px-10 lg:grid-cols-2 lg:px-14 [[data-theme='dark']_&]:!border-[#263b5c] [[data-theme='dark']_&]:!bg-[#101f3c]">
        <div className="relative flex min-h-64 items-center justify-center">
          <div className="absolute h-56 w-56 rounded-full border border-dashed border-blue-300 [[data-theme='dark']_&]:!border-blue-400/30" />
          <div className="absolute h-40 w-40 rounded-full border border-blue-200 [[data-theme='dark']_&]:!border-blue-400/25" />

          <div className="relative flex h-32 w-32 items-center justify-center rounded-[30px] border border-blue-100 bg-white shadow-xl shadow-blue-900/10 [[data-theme='dark']_&]:!border-[#30496d] [[data-theme='dark']_&]:!bg-[#172b49]">
            <FinoraLogo className="h-20 w-20" />
          </div>

          <span className="absolute left-[18%] top-7 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-lg text-blue-600 shadow-lg [[data-theme='dark']_&]:!bg-[#172b49] [[data-theme='dark']_&]:!text-blue-300">
            ⇄
          </span>

          <span className="absolute right-[15%] top-1/2 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-lg text-emerald-600 shadow-lg [[data-theme='dark']_&]:!bg-[#172b49] [[data-theme='dark']_&]:!text-emerald-300">
            ◎
          </span>

          <span className="absolute bottom-5 left-[32%] flex h-11 w-11 items-center justify-center rounded-xl bg-white text-lg text-purple-600 shadow-lg [[data-theme='dark']_&]:!bg-[#172b49] [[data-theme='dark']_&]:!text-purple-300">
            ▤
          </span>
        </div>

        <div>
          <span className="text-[11px] font-extrabold tracking-[0.16em] text-blue-600 [[data-theme='dark']_&]:!text-blue-400">
            ABOUT FINORA
          </span>

          <h2 className={`mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl ${darkText}`}>
            What is this project for?
          </h2>

          <p className={`mt-5 text-sm leading-8 text-slate-600 ${darkMuted}`}>
            Finora is a personal finance planner built to help people
            understand and organize their money. It provides tools for
            recording transactions, planning budgets, tracking savings goals,
            and reviewing financial reports.
          </p>

          <div className="mt-7 space-y-4">
            {[
              'Keep your financial activities organized.',
              'Plan your spending with budgets.',
              'Monitor your savings and financial progress.',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-black text-emerald-700 [[data-theme='dark']_&]:!bg-emerald-500/15 [[data-theme='dark']_&]:!text-emerald-300">
                  ✓
                </span>
                <p className={`text-sm font-medium leading-6 text-slate-600 ${darkMuted}`}>
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-[11px] font-extrabold tracking-[0.16em] text-blue-600 [[data-theme='dark']_&]:!text-blue-400">
            GETTING STARTED
          </span>

          <h2 className={`mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl ${darkText}`}>
            How does Finora work?
          </h2>

          <p className={`mt-4 text-sm leading-7 text-slate-500 ${darkMuted}`}>
            Three simple steps to get started with your finances.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className={`rounded-2xl border border-slate-200 bg-white p-7 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg [[data-theme='dark']_&]:hover:!border-blue-400/40 ${darkSurface}`}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-sm font-black text-white shadow-lg shadow-blue-600/20">
                {step.number}
              </span>

              <h3 className={`mt-6 text-lg font-extrabold text-slate-900 ${darkText}`}>
                {step.title}
              </h3>

              <p className={`mt-3 text-sm leading-7 text-slate-500 ${darkMuted}`}>
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-blue-500 px-6 py-14 text-center sm:px-12">
        <div className="absolute -left-16 -top-28 h-64 w-64 rounded-full border border-white/15" />
        <div className="absolute -bottom-36 -right-12 h-72 w-72 rounded-full border border-white/15" />

        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-black tracking-tight text-white sm:text-4xl">
            Ready to organize your finances?
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-blue-100">
            Explore your Finora workspace and get started.
          </p>

          <Link
            to="/dashboard"
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-white px-7 text-sm font-extrabold text-blue-700 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
          >
            Open Finora <span className="text-lg">→</span>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="flex flex-col items-center justify-between gap-5 border-t border-slate-100 py-9 sm:flex-row [[data-theme='dark']_&]:!border-slate-700">
        <div className="flex items-center gap-3">
          <FinoraLogo className="h-9 w-9" />
          <strong className={`text-base font-black text-slate-900 ${darkText}`}>
            Finora
          </strong>
        </div>

        <p className={`text-xs text-slate-500 ${darkMuted}`}>
          Personal finance, made clearer.
        </p>

        <span className="text-xs text-slate-400">
          © 2026 Finora
        </span>
      </footer>
    </div>
  )
}
