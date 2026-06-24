import { useState } from 'react'
import { validateIncomeForm } from '../utils/validation'

export default function IncomeSetup({ onSubmit }) {
  const [form, setForm] = useState({
    userName: '',
    userEmail: '',
    monthlyIncome: '',
  })
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateIncomeForm({ monthlyIncome: form.monthlyIncome })
    if (!form.userName.trim()) {
      nextErrors.userName = 'Your name is required.'
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    onSubmit({
      income: Number(form.monthlyIncome),
      userName: form.userName,
      userEmail: form.userEmail,
    })
  }

  return (
    <div className="onboarding-card panel-surface">
      <div className="onboarding-brand">
        <h1>TIPid</h1>
        <p>budget tracker</p>
      </div>
      <div className="panel-header">
        <h2>Welcome to TIPid</h2>
        <p>Set up your profile and monthly income to start tracking.</p>
      </div>
      <form className="form-stack" onSubmit={handleSubmit}>
        <label className="field">
          <span>Your name</span>
          <input
            type="text"
            name="userName"
            value={form.userName}
            onChange={handleChange}
            placeholder="e.g. DietherTheAdmin"
          />
          {errors.userName && <span className="field-error">{errors.userName}</span>}
        </label>
        <label className="field">
          <span>Email (optional)</span>
          <input
            type="email"
            name="userEmail"
            value={form.userEmail}
            onChange={handleChange}
            placeholder="you@example.com"
          />
        </label>
        <label className="field">
          <span>Monthly income</span>
          <input
            type="number"
            name="monthlyIncome"
            min="0"
            step="0.01"
            value={form.monthlyIncome}
            onChange={handleChange}
            placeholder="e.g. 12000"
          />
          {errors.monthlyIncome && (
            <span className="field-error">{errors.monthlyIncome}</span>
          )}
        </label>
        <button type="submit" className="btn btn-primary">
          Get started
        </button>
      </form>
    </div>
  )
}
