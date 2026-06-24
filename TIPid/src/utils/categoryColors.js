export const CHART_COLOR_PALETTE = [
  '#1f6b45',
  '#f4a261',
  '#fbbf24',
  '#457b9d',
  '#e76f51',
  '#8b5cf6',
  '#2a9d8f',
  '#6bbf8a',
]

const NAMED_DEFAULTS = [
  { match: ['food', 'meal', 'grocer'], color: '#f4a261' },
  { match: ['transport', 'commute', 'gas'], color: '#fbbf24' },
  { match: ['rent', 'housing', 'home'], color: '#457b9d' },
  { match: ['utilit'], color: '#2a9d8f' },
  { match: ['health', 'medical'], color: '#e76f51' },
  { match: ['entertain'], color: '#8b5cf6' },
  { match: ['shop'], color: '#6bbf8a' },
]

export function getDefaultCategoryColor(name, index = 0) {
  const key = name.toLowerCase()

  for (const entry of NAMED_DEFAULTS) {
    if (entry.match.some((term) => key.includes(term))) {
      return entry.color
    }
  }

  return CHART_COLOR_PALETTE[index % CHART_COLOR_PALETTE.length]
}

export function normalizeCategory(category, index = 0) {
  return {
    ...category,
    chartColor: category.chartColor || getDefaultCategoryColor(category.name, index),
  }
}

export function normalizeCategories(categories) {
  return categories.map((category, index) => normalizeCategory(category, index))
}

export function getCategoryChartColor(category, index = 0) {
  return category.chartColor || getDefaultCategoryColor(category.name, index)
}
