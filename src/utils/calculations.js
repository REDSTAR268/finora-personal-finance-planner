
export function calculateTotals(transactions) {
  const income = transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((total, transaction) => total + Number(transaction.amount), 0)

  const expenses = transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((total, transaction) => total + Number(transaction.amount), 0)

  return {
    income,
    expenses,
    balance: income - expenses,
    savings: income - expenses,
  }
}

export function calculateMonthlyTotals(transactions) {
  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()

  return calculateTotals(
    transactions.filter((transaction) => {
      const date = new Date(`${transaction.date}T00:00:00`)

      return (
        date.getMonth() === currentMonth &&
        date.getFullYear() === currentYear
      )
    }),
  )
}

export function calculateCategoryExpenses(transactions) {
  return transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((categories, transaction) => {
      const category = transaction.category

      categories[category] =
        (categories[category] || 0) + Number(transaction.amount)

      return categories
    }, {})
}

export function calculateBudgetProgress(budget, transactions) {
  const spent = transactions
    .filter(
      (transaction) =>
        transaction.type === 'expense' &&
        transaction.category === budget.category &&
        new Date(`${transaction.date}T00:00:00`).getMonth() ===
          new Date().getMonth() &&
        new Date(`${transaction.date}T00:00:00`).getFullYear() ===
          new Date().getFullYear(),
    )
    .reduce((total, transaction) => total + Number(transaction.amount), 0)

  const limit = Number(budget.limit)
  const remaining = limit - spent
  const percentage = limit > 0 ? (spent / limit) * 100 : 0

  return {
    spent,
    remaining,
    percentage: Math.min(percentage, 100),
    exceeded: spent > limit,
  }
}

export function formatCurrency(amount, currency = 'NGN') {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0)
}
