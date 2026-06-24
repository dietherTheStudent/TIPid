import { useEffect, useState } from 'react'
import {
  getDefaultCategoryColor,
  normalizeCategories,
} from '../utils/categoryColors'

const STORAGE_KEY = 'tipid-budget-data'

const DEFAULT_CATEGORIES = [
  { id: 'food', name: 'Food', budgetLimit: null, chartColor: '#f4a261' },
  { id: 'transportation', name: 'Transportation', budgetLimit: null, chartColor: '#fbbf24' },
  { id: 'rent', name: 'Rent', budgetLimit: null, chartColor: '#457b9d' },
]

function loadStoredData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function createId() {
  return crypto.randomUUID()
}

export function useBudgetStorage() {
  const stored = loadStoredData()

  const [monthlyIncome, setMonthlyIncome] = useState(stored?.monthlyIncome ?? 0)
  const [categories, setCategories] = useState(
    normalizeCategories(stored?.categories ?? DEFAULT_CATEGORIES),
  )
  const [expenses, setExpenses] = useState(stored?.expenses ?? [])
  const [onboardingComplete, setOnboardingComplete] = useState(
    stored?.onboardingComplete ?? false,
  )
  const [userName, setUserName] = useState(stored?.userName ?? '')
  const [userEmail, setUserEmail] = useState(stored?.userEmail ?? '')

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        monthlyIncome,
        categories,
        expenses,
        onboardingComplete,
        userName,
        userEmail,
      }),
    )
  }, [monthlyIncome, categories, expenses, onboardingComplete, userName, userEmail])

  function completeOnboarding({ income, userName: name, userEmail: email }) {
    setMonthlyIncome(income)
    setUserName(name?.trim() || 'User')
    setUserEmail(email?.trim() || '')
    setOnboardingComplete(true)
  }

  function updateMonthlyIncome(income) {
    setMonthlyIncome(income)
  }

  function updateProfile({ userName: name, userEmail: email }) {
    setUserName(name?.trim() || 'User')
    setUserEmail(email?.trim() || '')
  }

  function signOut() {
    localStorage.removeItem(STORAGE_KEY)
    setMonthlyIncome(0)
    setCategories(DEFAULT_CATEGORIES)
    setExpenses([])
    setUserName('')
    setUserEmail('')
    setOnboardingComplete(false)
  }

  function addCategory({ name, budgetLimit }) {
    let createdCategory = null

    setCategories((prev) => {
      createdCategory = {
        id: createId(),
        name: name.trim(),
        budgetLimit: budgetLimit === '' || budgetLimit === null ? null : Number(budgetLimit),
        chartColor: getDefaultCategoryColor(name.trim(), prev.length),
      }
      return [...prev, createdCategory]
    })

    return createdCategory
  }

  function updateCategoryColor(id, chartColor) {
    setCategories((prev) =>
      prev.map((category) => (category.id === id ? { ...category, chartColor } : category)),
    )
  }

  function updateCategory(id, updates) {
    setCategories((prev) =>
      prev.map((category) =>
        category.id === id
          ? {
              ...category,
              ...updates,
              name: updates.name !== undefined ? updates.name.trim() : category.name,
              budgetLimit:
                updates.budgetLimit !== undefined
                  ? updates.budgetLimit === '' || updates.budgetLimit === null
                    ? null
                    : Number(updates.budgetLimit)
                  : category.budgetLimit,
            }
          : category,
      ),
    )
  }

  function deleteCategory(id) {
    setCategories((prev) => prev.filter((category) => category.id !== id))
    setExpenses((prev) => prev.filter((expense) => expense.categoryId !== id))
  }

  function addExpense({ categoryId, amount, note, date }) {
    const expense = {
      id: createId(),
      categoryId,
      amount: Number(amount),
      note: note.trim(),
      date: date || new Date().toISOString().slice(0, 10),
    }
    setExpenses((prev) => [expense, ...prev])
    return expense
  }

  function updateExpense(id, updates) {
    setExpenses((prev) =>
      prev.map((expense) =>
        expense.id === id
          ? {
              ...expense,
              ...updates,
              amount: updates.amount !== undefined ? Number(updates.amount) : expense.amount,
              note: updates.note !== undefined ? updates.note.trim() : expense.note,
            }
          : expense,
      ),
    )
  }

  function deleteExpense(id) {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
  }

  return {
    monthlyIncome,
    categories,
    expenses,
    onboardingComplete,
    userName,
    userEmail,
    completeOnboarding,
    updateMonthlyIncome,
    updateProfile,
    signOut,
    addCategory,
    updateCategory,
    updateCategoryColor,
    deleteCategory,
    addExpense,
    updateExpense,
    deleteExpense,
  }
}
