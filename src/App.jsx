
import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Layout from './components/Layout'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import Transactions from './components/forms/Transactions'
import Budgets from './pages/Budgets'
import SavingsGoals from './pages/SavingsGoals'
import Reports from './pages/Reports'
import Settings from './pages/Settings'

const STORAGE_KEYS = {
  transactions: 'finora-transactions',
  budgets: 'finora-budgets',
  goals: 'finora-goals',
  settings: 'finora-user-settings',
}

const DEFAULT_SETTINGS = {
  name: 'Finance User',
  dateFormat: 'en-GB',
  compactMode: false,
  theme: 'light',
}

function loadData(key) {
  try {
    const saved = localStorage.getItem(key)
    const parsed = saved ? JSON.parse(saved) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function loadSettings() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.settings) || '{}',
    )

    return {
      ...DEFAULT_SETTINGS,
      ...saved,
      theme: saved.theme === 'dark' ? 'dark' : 'light',
      dateFormat: ['en-GB', 'en-US', 'en-CA'].includes(
        saved.dateFormat,
      )
        ? saved.dateFormat
        : 'en-GB',
      compactMode: Boolean(saved.compactMode),
    }
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

function AppContent() {
  const [transactions, setTransactions] = useState(
    () => loadData(STORAGE_KEYS.transactions),
  )

  const [budgets, setBudgets] = useState(
    () => loadData(STORAGE_KEYS.budgets),
  )

  const [goals, setGoals] = useState(
    () => loadData(STORAGE_KEYS.goals),
  )

  const [settings, setSettings] = useState(loadSettings)

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.transactions,
      JSON.stringify(transactions),
    )
  }, [transactions])

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.budgets,
      JSON.stringify(budgets),
    )
  }, [budgets])

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.goals,
      JSON.stringify(goals),
    )
  }, [goals])

  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme
    document.documentElement.dataset.dateFormat =
      settings.dateFormat
    document.documentElement.dataset.compact = String(
      settings.compactMode,
    )

    localStorage.setItem(
      STORAGE_KEYS.settings,
      JSON.stringify(settings),
    )
  }, [settings])

  return (
    <Routes>
      <Route
        element={
          <Layout
            budgets={budgets}
            goals={goals}
            transactions={transactions}
          />
        }
      >
        <Route path="/" element={<LandingPage />} />

        <Route
          path="/dashboard"
          element={
            <Dashboard
              transactions={transactions}
              budgets={budgets}
              goals={goals}
            />
          }
        />

        <Route
          path="/transactions"
          element={
            <Transactions
              transactions={transactions}
              setTransactions={setTransactions}
            />
          }
        />

        <Route
          path="/budgets"
          element={
            <Budgets
              budgets={budgets}
              setBudgets={setBudgets}
              transactions={transactions}
            />
          }
        />

        <Route
          path="/savings-goals"
          element={
            <SavingsGoals
              goals={goals}
              setGoals={setGoals}
            />
          }
        />

        <Route
          path="/reports"
          element={<Reports transactions={transactions} />}
        />

        <Route
          path="/settings"
          element={
            <Settings
              settings={settings}
              setSettings={setSettings}
            />
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
