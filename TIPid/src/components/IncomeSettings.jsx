import { useState } from 'react'
import { formatCurrency } from '../utils/budgetCalculations'
import { validateIncomeForm } from '../utils/validation'

export default function IncomeSettings({
  monthlyIncome,
  userName,
  userEmail,
  onUpdateIncome,
  onUpdateProfile,
}) {
  const [incomeEditing, setIncomeEditing] = useState(false)
  const [profileEditing, setProfileEditing] = useState(false)
  const [incomeValue, setIncomeValue] = useState(String(monthlyIncome))
  const [profileForm, setProfileForm] = useState({ userName, userEmail })
  const [errors, setErrors] = useState({})

  function handleIncomeChange(event) {
    setIncomeValue(event.target.value)
    setErrors((prev) => ({ ...prev, monthlyIncome: undefined }))
  }

  function handleProfileChange(event) {
    const { name, value } = event.target
    setProfileForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function handleIncomeSubmit(event) {
    event.preventDefault()
    const nextErrors = validateIncomeForm({ monthlyIncome: incomeValue })
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    onUpdateIncome(Number(incomeValue))
    setIncomeEditing(false)
  }

  function handleProfileSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!profileForm.userName.trim()) {
      nextErrors.userName = 'Your name is required.'
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    onUpdateProfile(profileForm)
    setProfileEditing(false)
  }

  return (
    <div className="page-stack">
      <section className="panel-surface settings-panel">
        <div className="panel-header row-header">
          <div>
            <h3>Profile</h3>
            <p>{userName} · {userEmail || 'No email set'}</p>
          </div>
          {!profileEditing && (
            <button type="button" className="btn btn-secondary btn-small" onClick={() => setProfileEditing(true)}>
              Edit profile
            </button>
          )}
        </div>
        {profileEditing ? (
          <form className="form-stack" onSubmit={handleProfileSubmit}>
            <label className="field">
              <span>Name</span>
              <input
                type="text"
                name="userName"
                value={profileForm.userName}
                onChange={handleProfileChange}
              />
              {errors.userName && <span className="field-error">{errors.userName}</span>}
            </label>
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                name="userEmail"
                value={profileForm.userEmail}
                onChange={handleProfileChange}
              />
            </label>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-small">Save</button>
              <button
                type="button"
                className="btn btn-ghost btn-small"
                onClick={() => {
                  setProfileForm({ userName, userEmail })
                  setProfileEditing(false)
                  setErrors({})
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : null}
      </section>

      <section className="panel-surface settings-panel">
        <div className="panel-header row-header">
          <div>
            <h3>Monthly income</h3>
            <p>{formatCurrency(monthlyIncome)}</p>
          </div>
          {!incomeEditing && (
            <button type="button" className="btn btn-secondary btn-small" onClick={() => setIncomeEditing(true)}>
              Edit income
            </button>
          )}
        </div>
        {incomeEditing ? (
          <form className="form-stack" onSubmit={handleIncomeSubmit}>
            <label className="field">
              <span>Monthly income</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={incomeValue}
                onChange={handleIncomeChange}
              />
              {errors.monthlyIncome && (
                <span className="field-error">{errors.monthlyIncome}</span>
              )}
            </label>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-small">Save</button>
              <button
                type="button"
                className="btn btn-ghost btn-small"
                onClick={() => {
                  setIncomeValue(String(monthlyIncome))
                  setIncomeEditing(false)
                  setErrors({})
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : null}
      </section>
    </div>
  )
}
