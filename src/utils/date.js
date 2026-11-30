
const DATE_FORMATS = {
  'en-GB': {
    order: ['day', 'month', 'year'],
    locale: 'en-GB',
  },
  'en-US': {
    order: ['month', 'day', 'year'],
    locale: 'en-US',
  },
  'en-CA': {
    order: ['year', 'month', 'day'],
    locale: 'en-CA',
  },
}

export function getDateLocale() {
  if (typeof document === 'undefined') {
    return 'en-GB'
  }

  return (
    DATE_FORMATS[
      document.documentElement.dataset.dateFormat
    ]?.locale || 'en-GB'
  )
}

export function getLocalDateInputValue(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function parseDate(value) {
  if (value instanceof Date) {
    return value
  }

  if (
    typeof value === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(value)
  ) {
    const [year, month, day] = value.split('-').map(Number)

    return new Date(year, month - 1, day)
  }

  return new Date(value)
}

export function formatDate(value, options = {}) {
  if (!value) return ''

  const date = parseDate(value)

  if (Number.isNaN(date.getTime())) {
    return String(value)
  }

  const locale = getDateLocale()
  const format = DATE_FORMATS[locale] || DATE_FORMATS['en-GB']

  const parts = new Intl.DateTimeFormat(
    format.locale,
    options,
  ).formatToParts(date)

  const values = Object.fromEntries(
    parts.map((part) => [part.type, part.value]),
  )

  if (
    options.month === 'long' ||
    options.month === 'short' ||
    options.month === 'narrow'
  ) {
    return parts.map((part) => part.value).join('')
  }

  if (options.year || options.month || options.day) {
    const ordered = format.order
      .filter((part) => values[part])
      .map((part) =>
        part === 'year'
          ? values[part]
          : values[part].padStart(2, '0'),
      )

    return ordered.join(locale === 'en-CA' ? '-' : '/')
  }

  return parts.map((part) => part.value).join('')
}
