export function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

export function formatLongDate(date = new Date()) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatShortDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function getCategoryIcon(name) {
  const key = name.toLowerCase()

  if (key.includes('food') || key.includes('meal') || key.includes('grocer')) return '🍱'
  if (key.includes('transport') || key.includes('commute') || key.includes('gas')) return '🚌'
  if (key.includes('rent') || key.includes('housing') || key.includes('home')) return '🏠'
  if (key.includes('utilit')) return '💡'
  if (key.includes('health') || key.includes('medical')) return '🏥'
  if (key.includes('entertain')) return '🎬'
  if (key.includes('shop')) return '🛍️'
  if (key.includes('save')) return '💰'

  return '📁'
}

export function getCategoryStatus(category, expenses) {
  if (!category.budgetLimit || category.budgetLimit <= 0) {
    return { label: 'On track', tone: 'on-track' }
  }

  const spent = expenses
    .filter((expense) => expense.categoryId === category.id)
    .reduce((sum, expense) => sum + expense.amount, 0)

  const ratio = spent / category.budgetLimit

  if (ratio >= 1) return { label: 'Over limit', tone: 'over-limit' }
  if (ratio >= 0.8) return { label: 'Near limit', tone: 'near-limit' }
  return { label: 'On track', tone: 'on-track' }
}
