import {
  formatCurrency,
  getBiggestExpenseCategory,
  getCategoryTotal,
  getTotalSaved,
  getTotalSpent,
} from '../utils/budgetCalculations'
import { getCategoryIcon, getCategoryStatus } from '../utils/displayHelpers'
import RecentExpensesTable from './RecentExpensesTable'

function CategorySummaryCard({ category, expenses }) {
  const spent = getCategoryTotal(category.id, expenses)
  const status = getCategoryStatus(category, expenses)

  return (
    <article className="category-summary-card">
      <div className="category-summary-top">
        <span className="category-emoji">{getCategoryIcon(category.name)}</span>
        <span className={`status-badge status-${status.tone}`}>{status.label}</span>
      </div>
      <h3>{category.name}</h3>
      <p>{formatCurrency(spent)} spent</p>
    </article>
  )
}

export default function Dashboard({
  monthlyIncome,
  categories,
  expenses,
  onManageCategories,
  onViewAllExpenses,
}) {
  const totalSpent = getTotalSpent(expenses)
  const remaining = getTotalSaved(monthlyIncome, expenses)
  const recentExpenses = expenses.slice(0, 5)

  const summaryCards = [
    { label: 'Monthly Income', value: formatCurrency(monthlyIncome) },
    { label: 'Spent this month', value: formatCurrency(totalSpent) },
    { label: 'Remaining balance', value: formatCurrency(remaining) },
  ]

  return (
    <div className="dashboard-content">
      <section className="summary-cards">
        {summaryCards.map((card) => (
          <article key={card.label} className="summary-card">
            <span>{card.label}</span>
            <strong>{card.value}</strong>
          </article>
        ))}
      </section>

      <section className="content-section">
        <div className="section-heading">
          <h3>Spending by category</h3>
          <button type="button" className="text-link" onClick={onManageCategories}>
            Manage →
          </button>
        </div>
        <div className="category-summary-grid">
          {categories.map((category) => (
            <CategorySummaryCard key={category.id} category={category} expenses={expenses} />
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <h3>Recent expenses</h3>
          <button type="button" className="text-link" onClick={onViewAllExpenses}>
            View all →
          </button>
        </div>
        <RecentExpensesTable
          expenses={recentExpenses}
          categories={categories}
          emptyMessage="No expenses logged yet."
        />
      </section>
    </div>
  )
}

export function SummaryStats({ monthlyIncome, categories, expenses }) {
  const totalSpent = getTotalSpent(expenses)
  const totalSaved = getTotalSaved(monthlyIncome, expenses)
  const biggest = getBiggestExpenseCategory(categories, expenses)

  const stats = [
    { label: 'Total Spent', value: formatCurrency(totalSpent) },
    {
      label: 'Total Saved',
      value: formatCurrency(totalSaved),
      tone: totalSaved >= 0 ? 'positive' : 'negative',
    },
    {
      label: 'Biggest Expense Category',
      value: biggest ? `${biggest.category.name} (${formatCurrency(biggest.total)})` : 'None yet',
    },
  ]

  return (
    <div className="summary-stats-grid">
      {stats.map((stat) => (
        <article key={stat.label} className={`summary-stat-card${stat.tone ? ` tone-${stat.tone}` : ''}`}>
          <span>{stat.label}</span>
          <strong>{stat.value}</strong>
        </article>
      ))}
    </div>
  )
}
