export function validateExpenseForm({ amount, categoryId }) {
  const errors = {}

  if (!categoryId) {
    errors.categoryId = 'Please select a category.'
  }

  if (amount === '' || amount === null || amount === undefined) {
    errors.amount = 'Amount is required.'
  } else if (Number.isNaN(Number(amount))) {
    errors.amount = 'Amount must be a valid number.'
  } else if (Number(amount) <= 0) {
    errors.amount = 'Amount must be greater than zero.'
  }

  return errors
}

export function validateCategoryForm({ name }) {
  const errors = {}

  if (!name.trim()) {
    errors.name = 'Category name is required.'
  }

  return errors
}

export function validateIncomeForm({ monthlyIncome }) {
  const errors = {}

  if (monthlyIncome === '' || monthlyIncome === null || monthlyIncome === undefined) {
    errors.monthlyIncome = 'Monthly income is required.'
  } else if (Number.isNaN(Number(monthlyIncome))) {
    errors.monthlyIncome = 'Income must be a valid number.'
  } else if (Number(monthlyIncome) <= 0) {
    errors.monthlyIncome = 'Income must be greater than zero.'
  }

  return errors
}
