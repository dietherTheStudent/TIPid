import RecentExpensesTable from './RecentExpensesTable'

export default function ExpenseList({ expenses, categories, onUpdate, onDelete }) {
  return (
    <RecentExpensesTable
      expenses={expenses}
      categories={categories}
      emptyMessage="No expenses match your filters yet."
      showActions
      onUpdate={onUpdate}
      onDelete={onDelete}
    />
  )
}
