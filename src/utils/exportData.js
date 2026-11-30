
function escapeCSV(value) {
  const text = String(value ?? '')
  return `"${text.replace(/"/g, '""')}"`
}

export function exportTransactionsCSV(transactions) {
  const headers = ['Description', 'Type', 'Category', 'Amount (NGN)', 'Date']

  const rows = transactions.map((transaction) => [
    transaction.description,
    transaction.type,
    transaction.category,
    transaction.amount,
    transaction.date,
  ])

  const csv = [
    headers.map(escapeCSV).join(','),
    ...rows.map((row) => row.map(escapeCSV).join(',')),
  ].join('\n')

  downloadFile(
    '\uFEFF' + csv,
    'personal-finance-transactions.csv',
    'text/csv;charset=utf-8;',
  )
}

export function exportFinancialSummary(transactions) {
  const income = transactions
    .filter((item) => item.type === 'income')
    .reduce((sum, item) => sum + Number(item.amount), 0)

  const expenses = transactions
    .filter((item) => item.type === 'expense')
    .reduce((sum, item) => sum + Number(item.amount), 0)

  const balance = income - expenses

  const summary = [
    ['PERSONAL FINANCE PLANNER'],
    ['Financial Summary'],
    ['Generated', new Date().toLocaleString()],
    [],
    ['Metric', 'Amount (NGN)'],
    ['Total Income', income],
    ['Total Expenses', expenses],
    ['Net Balance', balance],
    [],
    ['Transaction Details'],
    ['Description', 'Type', 'Category', 'Amount (NGN)', 'Date'],
    ...transactions.map((item) => [
      item.description,
      item.type,
      item.category,
      item.amount,
      item.date,
    ]),
  ]

  const csv = summary
    .map((row) => row.map(escapeCSV).join(','))
    .join('\n')

  downloadFile(
    '\uFEFF' + csv,
    'personal-finance-report.csv',
    'text/csv;charset=utf-8;',
  )
}

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()

  URL.revokeObjectURL(url)
}
