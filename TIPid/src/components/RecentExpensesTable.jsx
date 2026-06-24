import { useState } from 'react'
import { formatCurrency } from '../utils/budgetCalculations'
import { formatShortDate, getCategoryIcon } from '../utils/displayHelpers'
import { validateExpenseForm } from '../utils/validation'

function ExpenseTableRow({ expense, categoryName, showActions, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [form, setForm] = useState({
    amount: String(expense.amount),
    note: expense.note,
  })
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function handleSave() {
    const nextErrors = validateExpenseForm({
      amount: form.amount,
      categoryId: expense.categoryId,
    })
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    onUpdate(expense.id, { amount: form.amount, note: form.note })
    setIsEditing(false)
  }

  function handleCancel() {
    setForm({ amount: String(expense.amount), note: expense.note })
    setErrors({})
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <tr className="editing-row">
        <td>{formatShortDate(expense.date)}</td>
        <td>
          <span className="category-cell">
            <span className="category-emoji">{getCategoryIcon(categoryName)}</span>
            {categoryName}
          </span>
        </td>
        <td colSpan={showActions ? 3 : 2}>
          <div className="inline-edit">
            <input
              type="number"
              name="amount"
              min="0"
              step="0.01"
              value={form.amount}
              onChange={handleChange}
              placeholder="Amount"
            />
            <input
              type="text"
              name="note"
              value={form.note}
              onChange={handleChange}
              placeholder="Note"
            />
            {errors.amount && <span className="field-error">{errors.amount}</span>}
            <div className="item-actions">
              <button type="button" className="btn btn-primary btn-small" onClick={handleSave}>
                Save
              </button>
              <button type="button" className="btn btn-ghost btn-small" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </div>
        </td>
      </tr>
    )
  }

  return (
    <tr>
      <td>{formatShortDate(expense.date)}</td>
      <td>
        <span className="category-cell">
          <span className="category-emoji">{getCategoryIcon(categoryName)}</span>
          {categoryName}
        </span>
      </td>
      <td className="note-cell">{expense.note || '—'}</td>
      <td className="amount-cell">{formatCurrency(expense.amount)}</td>
      {showActions && (
        <td>
          <div className="table-actions">
            <button type="button" className="btn btn-ghost btn-small" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button type="button" className="btn btn-danger btn-small" onClick={() => onDelete(expense.id)}>
              Delete
            </button>
          </div>
        </td>
      )}
    </tr>
  )
}

export default function RecentExpensesTable({
  expenses,
  categories,
  emptyMessage,
  showActions = false,
  onUpdate,
  onDelete,
}) {
  const categoryMap = Object.fromEntries(categories.map((category) => [category.id, category]))

  if (expenses.length === 0) {
    return <div className="empty-state panel-surface">{emptyMessage}</div>
  }

  return (
    <div className="table-panel panel-surface">
      <table className="expense-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Note</th>
            <th>Amount</th>
            {showActions && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <ExpenseTableRow
              key={expense.id}
              expense={expense}
              categoryName={categoryMap[expense.categoryId]?.name ?? 'Unknown'}
              showActions={showActions}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
