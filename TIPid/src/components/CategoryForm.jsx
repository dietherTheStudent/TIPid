import { useState } from 'react'
import { validateCategoryForm } from '../utils/validation'

export default function CategoryForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', budgetLimit: '' })
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateCategoryForm(form)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    onSubmit(form)
    setForm({ name: '', budgetLimit: '' })
    setErrors({})
  }

  return (
    <section className="panel-surface form-panel">
      <div className="panel-header">
        <h3>Add category</h3>
        <p>Create a spending category with an optional budget limit.</p>
      </div>
      <form className="form-grid" onSubmit={handleSubmit}>
        <label className="field">
          <span>Category name</span>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Utilities"
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </label>

        <label className="field">
          <span>Budget limit (optional)</span>
          <input
            type="number"
            name="budgetLimit"
            min="0"
            step="0.01"
            value={form.budgetLimit}
            onChange={handleChange}
            placeholder="Leave blank for no limit"
          />
        </label>

        <div className="form-actions field-full">
          <button type="submit" className="btn btn-primary">
            Add category
          </button>
        </div>
      </form>
    </section>
  )
}
