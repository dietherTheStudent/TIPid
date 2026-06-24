export function getTotalSpent(expenses) {
  return expenses.reduce((sum, expense) => sum + expense.amount, 0)
}

export function getTotalSaved(monthlyIncome, expenses) {
  return monthlyIncome - getTotalSpent(expenses)
}

export function getCategoryTotal(categoryId, expenses) {
  return expenses
    .filter((expense) => expense.categoryId === categoryId)
    .reduce((sum, expense) => sum + expense.amount, 0)
}

export function getBiggestExpenseCategory(categories, expenses) {
  if (categories.length === 0) return null

  let biggest = null

  categories.forEach((category) => {
    const total = getCategoryTotal(category.id, expenses)
    if (!biggest || total > biggest.total) {
      biggest = { category, total }
    }
  })

  return biggest?.total > 0 ? biggest : null
}

export function isNearBudgetLimit(category, expenses, threshold = 0.8) {
  if (!category.budgetLimit || category.budgetLimit <= 0) return false

  const spent = getCategoryTotal(category.id, expenses)
  return spent / category.budgetLimit >= threshold
}

export function hasLoggedToday(expenses) {
  const today = new Date().toISOString().slice(0, 10)
  return expenses.some((expense) => expense.date === today)
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
  }).format(amount)
}

export function filterExpenses(expenses, { categoryId, startDate, endDate }) {
  return expenses.filter((expense) => {
    if (categoryId && expense.categoryId !== categoryId) return false
    if (startDate && expense.date < startDate) return false
    if (endDate && expense.date > endDate) return false
    return true
  })
}

export function getCategoryBreakdown(categories, expenses) {
  const totalSpent = getTotalSpent(expenses)

  const slices = categories
    .map((category) => ({
      category,
      amount: getCategoryTotal(category.id, expenses),
    }))
    .filter((item) => item.amount > 0)
    .map((item) => ({
      ...item,
      percentage: totalSpent > 0 ? (item.amount / totalSpent) * 100 : 0,
    }))

  return { slices, totalSpent }
}
