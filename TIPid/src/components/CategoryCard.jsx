import { useState } from 'react'
import {
  formatCurrency,
  getCategoryTotal,
  isNearBudgetLimit,
} from '../utils/budgetCalculations'
import { getCategoryIcon, getCategoryStatus } from '../utils/displayHelpers'
import { validateCategoryForm } from '../utils/validation'

export default function CategoryCard({ category, expenses, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [form, setForm] = useState({
    name: category.name,
    budgetLimit: category.budgetLimit ?? '',
  })
  const [errors, setErrors] = useState({})

  const spent = getCategoryTotal(category.id, expenses)
  const nearLimit = isNearBudgetLimit(category, expenses)
  const status = getCategoryStatus(category, expenses)
  const remaining =
    category.budgetLimit !== null ? Math.max(category.budgetLimit - spent, 0) : null

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function handleSave() {
    const nextErrors = validateCategoryForm(form)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    onUpdate(category.id, form)
    setIsEditing(false)
  }

  function handleCancelEdit() {
    setForm({ name: category.name, budgetLimit: category.budgetLimit ?? '' })
    setErrors({})
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <article className="category-manage-card editing">
        <div className="form-grid compact-grid">
          <label className="field">
            <span>Name</span>
            <input type="text" name="name" value={form.name} onChange={handleChange} />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </label>
          <label className="field">
            <span>Budget limit</span>
            <input
              type="number"
              name="budgetLimit"
              min="0"
              step="0.01"
              value={form.budgetLimit}
              onChange={handleChange}
              placeholder="Optional"
            />
          </label>
        </div>
        <div className="item-actions">
          <button type="button" className="btn btn-primary btn-small" onClick={handleSave}>
            Save
          </button>
          <button type="button" className="btn btn-ghost btn-small" onClick={handleCancelEdit}>
            Cancel
          </button>
        </div>
      </article>
    )
  }

  return (
    <article className={`category-manage-card${nearLimit ? ' near-limit' : ''}`}>
      <div className="category-manage-header">
        <div className="category-manage-title">
          <span className="category-emoji">{getCategoryIcon(category.name)}</span>
          <div>
            <h3>{category.name}</h3>
            <p>{formatCurrency(spent)} spent</p>
            {category.budgetLimit !== null && (
              <p className="subtle-text">
                Limit {formatCurrency(category.budgetLimit)} · Remaining {formatCurrency(remaining)}
              </p>
            )}
          </div>
        </div>
        <span className={`status-badge status-${status.tone}`}>{status.label}</span>
      </div>

      {category.budgetLimit !== null && (
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${Math.min((spent / category.budgetLimit) * 100, 100)}%` }}
          />
        </div>
      )}

      {confirmDelete ? (
        <div className="confirm-box">
          <p>Delete this category and its linked expenses?</p>
          <div className="item-actions">
            <button type="button" className="btn btn-danger btn-small" onClick={() => onDelete(category.id)}>
              Yes, delete
            </button>
            <button type="button" className="btn btn-ghost btn-small" onClick={() => setConfirmDelete(false)}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="item-actions">
          <button type="button" className="btn btn-secondary btn-small" onClick={() => setIsEditing(true)}>
            Edit
          </button>
          <button type="button" className="btn btn-danger btn-small" onClick={() => setConfirmDelete(true)}>
            Delete
          </button>
        </div>
      )}
    </article>
  )
}
