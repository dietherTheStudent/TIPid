import CategoryColorSettings from './CategoryColorSettings'
import { SummaryStats } from './Dashboard'
import ExpensePieChart from './ExpensePieChart'

export default function Summary({ categories, expenses, monthlyIncome, onColorChange }) {
  return (
    <div className="page-stack">
      <SummaryStats
        monthlyIncome={monthlyIncome}
        categories={categories}
        expenses={expenses}
      />
      <ExpensePieChart categories={categories} expenses={expenses} />
      <CategoryColorSettings categories={categories} onColorChange={onColorChange} />
      <p className="section-note">
        Totals recalculate automatically whenever you add, edit, or delete an expense.
      </p>
    </div>
  )
}
