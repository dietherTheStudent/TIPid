import { useState } from 'react'
import { validateExpenseForm } from '../utils/validation'

const EMPTY_FORM = {
  amount: '',
  categoryId: '',
  note: '',
  date: new Date().toISOString().slice(0, 10),
}

export default function ExpenseForm({ categories, onSubmit }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateExpenseForm(form)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onSubmit(form)
    setForm({ ...EMPTY_FORM, date: new Date().toISOString().slice(0, 10) })
    setErrors({})
  }

  return (
    <section className="panel-surface form-panel">
      <form className="form-grid" onSubmit={handleSubmit}>
        <label className="field">
          <span>Amount</span>
          <input
            type="number"
            name="amount"
            min="0"
            step="0.01"
            value={form.amount}
            onChange={handleChange}
            placeholder="0.00"
          />
          {errors.amount && <span className="field-error">{errors.amount}</span>}
        </label>

        <label className="field">
          <span>Category</span>
          <select name="categoryId" value={form.categoryId} onChange={handleChange}>
            <option value="">Select category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          {errors.categoryId && <span className="field-error">{errors.categoryId}</span>}
        </label>

        <label className="field">
          <span>Date</span>
          <input type="date" name="date" value={form.date} onChange={handleChange} />
        </label>

        <label className="field field-full">
          <span>Note (optional)</span>
          <input
            type="text"
            name="note"
            value={form.note}
            onChange={handleChange}
            placeholder="What was this for?"
          />
        </label>

        <div className="form-actions field-full">
          <button type="submit" className="btn btn-primary">
            + Log Expense
          </button>
        </div>
      </form>
    </section>
  )
}
