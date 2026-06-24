import { useMemo, useState } from 'react'
import './App.css'
import CategoryForm from './components/CategoryForm'
import CategoryList from './components/CategoryList'
import DailyCheckIn from './components/DailyCheckIn'
import Dashboard from './components/Dashboard'
import ExpenseFilters from './components/ExpenseFilters'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import IncomeSettings from './components/IncomeSettings'
import IncomeSetup from './components/IncomeSetup'
import PageHeader from './components/PageHeader'
import Sidebar from './components/Sidebar'
import Summary from './components/Summary'
import { useBudgetStorage } from './hooks/useBudgetStorage'
import { filterExpenses, hasLoggedToday } from './utils/budgetCalculations'

export default function App() {
  const {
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
  } = useBudgetStorage()

  const [activePage, setActivePage] = useState('dashboard')
  const [checkInDismissed, setCheckInDismissed] = useState(false)
  const [filters, setFilters] = useState({
    categoryId: '',
    startDate: '',
    endDate: '',
  })

  const filteredExpenses = useMemo(
    () => filterExpenses(expenses, filters),
    [expenses, filters],
  )

  const showCheckIn = !checkInDismissed && !hasLoggedToday(expenses)

  function navigate(page) {
    setActivePage(page)
  }

  function goToLogExpense() {
    setActivePage('log-expense')
  }

  if (!onboardingComplete) {
    return (
      <div className="onboarding-shell">
        <IncomeSetup onSubmit={completeOnboarding} />
      </div>
    )
  }

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={navigate}
        userName={userName}
        userEmail={userEmail}
        onSignOut={signOut}
      />

      <div className="main-area">
        {activePage === 'dashboard' && (
          <>
            <PageHeader
              userName={userName}
              showGreeting
              action={
                <button type="button" className="btn btn-primary" onClick={goToLogExpense}>
                  + Log Expense
                </button>
              }
            />
            <DailyCheckIn visible={showCheckIn} onDismiss={() => setCheckInDismissed(true)} />
            <Dashboard
              monthlyIncome={monthlyIncome}
              categories={categories}
              expenses={expenses}
              onManageCategories={() => navigate('categories')}
              onViewAllExpenses={() => navigate('history')}
            />
          </>
        )}

        {activePage === 'log-expense' && (
          <>
            <PageHeader title="Log Expense" subtitle="Add a daily expense against one of your categories." />
            <ExpenseForm categories={categories} onSubmit={addExpense} />
          </>
        )}

        {activePage === 'history' && (
          <>
            <PageHeader
              title="History"
              subtitle={`${filteredExpenses.length} entr${filteredExpenses.length === 1 ? 'y' : 'ies'} shown`}
            />
            <ExpenseFilters categories={categories} filters={filters} onChange={setFilters} />
            <ExpenseList
              expenses={filteredExpenses}
              categories={categories}
              onUpdate={updateExpense}
              onDelete={deleteExpense}
            />
          </>
        )}

        {activePage === 'categories' && (
          <>
            <PageHeader title="Categories" subtitle="Manage spending categories and budget limits." />
            <CategoryForm onSubmit={addCategory} />
            <CategoryList
              categories={categories}
              expenses={expenses}
              onUpdate={updateCategory}
              onDelete={deleteCategory}
            />
          </>
        )}

        {activePage === 'summary' && (
          <>
            <PageHeader
              title="Summary"
              subtitle="Computed totals that update after every change."
            />
            <Summary
              monthlyIncome={monthlyIncome}
              categories={categories}
              expenses={expenses}
              onColorChange={updateCategoryColor}
            />
          </>
        )}

        {activePage === 'settings' && (
          <>
            <PageHeader title="Settings" subtitle="Update your profile and monthly income." />
            <IncomeSettings
              monthlyIncome={monthlyIncome}
              userName={userName}
              userEmail={userEmail}
              onUpdateIncome={updateMonthlyIncome}
              onUpdateProfile={updateProfile}
            />
          </>
        )}
      </div>
    </div>
  )
}
