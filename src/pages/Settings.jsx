
import { useState } from 'react'

const defaultSettings = {
  name: 'Finance User',
  dateFormat: 'en-GB',
  compactMode: false,
  theme: 'light',
}

export default function Settings({ settings, setSettings }) {
  const [savedMessage, setSavedMessage] = useState('')

  function updateSetting(name, value) {
    setSettings((current) => ({
      ...current,
      [name]: value,
    }))

    setSavedMessage('')
  }

  function saveSettings(event) {
    event.preventDefault()
    setSavedMessage('Your preferences have been saved.')
  }

  function resetSettings() {
    if (window.confirm('Reset your preferences to their defaults?')) {
      setSettings({ ...defaultSettings })
      setSavedMessage('Your preferences have been reset.')
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <section>
        <p className="text-sm font-medium text-blue-600">
          Personalize your app
        </p>

        <h1 className="mt-1 text-3xl font-black text-slate-900">
          Settings
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Manage your profile and application preferences.
        </p>
      </section>

      <form onSubmit={saveSettings} className="space-y-6">
        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900">
              Profile
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Customize the name displayed in your planner.
            </p>
          </div>

          <label className="block max-w-xl text-sm font-semibold text-slate-600">
            Display name

            <input
              value={settings.name}
              onChange={(event) =>
                updateSetting('name', event.target.value)
              }
              maxLength={40}
              placeholder="Enter your name"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            />
          </label>
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900">
              Appearance
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Choose the look and atmosphere of Finora.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => updateSetting('theme', 'light')}
              aria-pressed={settings.theme === 'light'}
              className={`rounded-2xl border-2 p-4 text-left transition ${
                settings.theme === 'light'
                  ? 'border-blue-500 ring-2 ring-blue-100'
                  : 'border-slate-200'
              }`}
            >
              <div className="mb-3 overflow-hidden rounded-xl border border-blue-100 bg-blue-50 p-3">
                <div className="mb-2 h-3 w-1/2 rounded bg-white" />

                <div className="grid grid-cols-2 gap-2">
                  <div className="h-12 rounded-lg bg-white" />
                  <div className="h-12 rounded-lg bg-blue-200" />
                </div>
              </div>

              <span className="block font-bold text-slate-900">
                Light mode
              </span>

              <span className="mt-1 block text-xs text-slate-500">
                Soft blue and clean white
              </span>
            </button>

            <button
              type="button"
              onClick={() => updateSetting('theme', 'dark')}
              aria-pressed={settings.theme === 'dark'}
              className={`rounded-2xl border-2 p-4 text-left transition ${
                settings.theme === 'dark'
                  ? 'border-blue-500 ring-2 ring-blue-300/20'
                  : 'border-slate-200'
              }`}
            >
              <div className="mb-3 overflow-hidden rounded-xl border border-blue-900 bg-[#071329] p-3">
                <div className="mb-2 h-3 w-1/2 rounded bg-[#152b50]" />

                <div className="grid grid-cols-2 gap-2">
                  <div className="h-12 rounded-lg bg-[#101f3c]" />
                  <div className="h-12 rounded-lg bg-blue-600" />
                </div>
              </div>

              <span className="block font-bold text-slate-900">
                Dark mode
              </span>

              <span className="mt-1 block text-xs text-slate-500">
                Deep navy and strong blue
              </span>
            </button>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900">
              Preferences
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Choose how dates and information are displayed.
            </p>
          </div>

          <label className="block max-w-xl text-sm font-semibold text-slate-600">
            Date format

            <select
              value={settings.dateFormat}
              onChange={(event) =>
                updateSetting('dateFormat', event.target.value)
              }
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3"
            >
              <option value="en-GB">DD/MM/YYYY</option>
              <option value="en-US">MM/DD/YYYY</option>
              <option value="en-CA">YYYY-MM-DD</option>
            </select>
          </label>

          <label className="mt-6 flex cursor-pointer items-center justify-between gap-4">
            <span>
              <span className="block text-sm font-bold text-slate-700">
                Compact display
              </span>

              <span className="mt-1 block text-xs text-slate-400">
                Reduce card padding, gaps and spacing across the application.
              </span>
            </span>

            <input
              type="checkbox"
              checked={settings.compactMode}
              onChange={(event) =>
                updateSetting('compactMode', event.target.checked)
              }
              className="h-5 w-5 accent-blue-600"
            />
          </label>
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Application information
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-400">Application</p>
              <p className="mt-1 font-bold text-slate-800">
                Finora Personal Finance Planner
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-400">Version</p>
              <p className="mt-1 font-bold text-slate-800">
                2.1.0
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-400">Currency</p>
              <p className="mt-1 font-bold text-slate-800">
                Nigerian Naira (NGN)
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-400">Data storage</p>
              <p className="mt-1 font-bold text-slate-800">
                Browser local storage
              </p>
            </div>
          </div>
        </section>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
          >
            Save Preferences
          </button>

          <button
            type="button"
            onClick={resetSettings}
            className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-bold text-slate-600 hover:bg-slate-100"
          >
            Reset Preferences
          </button>
        </div>

        {savedMessage && (
          <p
            role="status"
            className="text-sm font-semibold text-emerald-600"
          >
            {savedMessage}
          </p>
        )}
      </form>
    </div>
  )
}
