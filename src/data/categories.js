
export const incomeCategories = ['Salary', 'Business', 'Other Income']

export const expenseCategories = [
  'Food',
  'Transport',
  'Education',
  'Entertainment',
  'Bills',
  'Shopping',
  'Health',
  'Other',
]

export const allCategories = [
  ...incomeCategories,
  ...expenseCategories,
]

export const navigationItems = [
  { name: 'Dashboard', path: '/', icon: 'dashboard' },
  { name: 'Transactions', path: '/transactions', icon: 'transactions' },
  { name: 'Budgets', path: '/budgets', icon: 'budgets' },
  { name: 'Savings Goals', path: '/savings-goals', icon: 'savings' },
  { name: 'Reports', path: '/reports', icon: 'reports' },
]
