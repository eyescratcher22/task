/**
 * calculations.js
 *
 * All derived financial data lives here.
 * Pure functions — no side effects, no imports from React.
 * Easy to reason about and test in isolation.
 *
 * Each function takes the full transactions array and returns
 * something useful for the UI to display.
 */

import { INCOME_CATEGORIES } from '../data/mockData'

/** Check if a transaction is income based on its category */
const isIncome = (t) => t.type === 'income'
const isExpense = (t) => t.type === 'expense'

// ─────────────────────────────────────────────────────
// SUMMARY TOTALS
// ─────────────────────────────────────────────────────

export function calcTotalIncome(transactions) {
  return transactions
    .filter(isIncome)
    .reduce((sum, t) => sum + t.amount, 0)
}

export function calcTotalExpenses(transactions) {
  return transactions
    .filter(isExpense)
    .reduce((sum, t) => sum + t.amount, 0)
}

export function calcBalance(transactions) {
  return calcTotalIncome(transactions) - calcTotalExpenses(transactions)
}

// ─────────────────────────────────────────────────────
// CHART DATA
// ─────────────────────────────────────────────────────

/**
 * Returns monthly breakdown for the AreaChart.
 * Groups transactions by "YYYY-MM", sorts chronologically.
 */
export function getMonthlyTrend(transactions) {
  const grouped = {}

  transactions.forEach(t => {
    const month = t.date.slice(0, 7)  // "YYYY-MM"
    if (!grouped[month]) {
      grouped[month] = { month, income: 0, expenses: 0 }
    }
    if (isIncome(t)) grouped[month].income += t.amount
    else grouped[month].expenses += t.amount
  })

  return Object.values(grouped)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map(row => ({
      ...row,
      // Running balance isn't per-month here, just net for tooltip
      net: row.income - row.expenses,
    }))
}

/**
 * Returns expense category breakdown for the Donut chart.
 * Sorted by amount descending so the biggest slice is first.
 */
export function getSpendingByCategory(transactions) {
  const totals = {}

  transactions.filter(isExpense).forEach(t => {
    totals[t.category] = (totals[t.category] || 0) + t.amount
  })

  const total = Object.values(totals).reduce((s, v) => s + v, 0)

  return Object.entries(totals)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: total > 0 ? (amount / total) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount)
}

// ─────────────────────────────────────────────────────
// INSIGHTS
// ─────────────────────────────────────────────────────

/** Biggest spending category and its total */
export function getTopSpendingCategory(transactions) {
  const breakdown = getSpendingByCategory(transactions)
  return breakdown[0] || null
}

/**
 * Compare current month vs previous month.
 * Returns spend amounts and delta percentage.
 */
export function getMonthlyComparison(transactions) {
  const now = new Date()
  const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1)
  const prevMonth = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}`

  // Fallback: if no data for actual current month, use most recent two months
  const trend = getMonthlyTrend(transactions)
  const current = trend.find(r => r.month === currentMonth) || trend[trend.length - 1]
  const previous = trend.find(r => r.month === prevMonth) || trend[trend.length - 2]

  const currentExpenses = current?.expenses || 0
  const prevExpenses = previous?.expenses || 0
  const changePercent = prevExpenses > 0
    ? ((currentExpenses - prevExpenses) / prevExpenses) * 100
    : 0

  return {
    current: currentExpenses,
    previous: prevExpenses,
    changePercent,
    currentMonth: current?.month,
    previousMonth: previous?.month,
  }
}

/** Average daily spending based on total expenses and date range */
export function getAvgDailySpending(transactions) {
  const expenses = transactions.filter(isExpense)
  if (expenses.length === 0) return 0

  const dates = expenses.map(t => new Date(t.date + 'T00:00:00'))
  const minDate = new Date(Math.min(...dates))
  const maxDate = new Date(Math.max(...dates))
  const daysDiff = Math.max(1, (maxDate - minDate) / (1000 * 60 * 60 * 24))

  return calcTotalExpenses(transactions) / daysDiff
}

/** The single most expensive transaction */
export function getMostExpensiveTransaction(transactions) {
  return transactions
    .filter(isExpense)
    .sort((a, b) => b.amount - a.amount)[0] || null
}

/**
 * Savings rate: what percentage of income is saved (not spent).
 * A negative rate means spending exceeded income.
 */
export function getSavingsRate(transactions) {
  const income = calcTotalIncome(transactions)
  const expenses = calcTotalExpenses(transactions)
  if (income === 0) return 0
  return ((income - expenses) / income) * 100
}

/** Income vs expense ratio as a simple fraction for display */
export function getIncomeExpenseRatio(transactions) {
  const income = calcTotalIncome(transactions)
  const expenses = calcTotalExpenses(transactions)
  if (income === 0) return { incomePercent: 0, expensePercent: 0 }

  const total = income + expenses
  return {
    incomePercent: (income / total) * 100,
    expensePercent: (expenses / total) * 100,
  }
}

// ─────────────────────────────────────────────────────
// FILTERING + SORTING (used in TransactionList)
// ─────────────────────────────────────────────────────

/**
 * Apply all active filters to a transactions array.
 * Returns a new filtered + sorted array without mutating the original.
 */
export function applyFilters(transactions, filters) {
  let result = [...transactions]

  if (filters.search) {
    const query = filters.search.toLowerCase()
    result = result.filter(t =>
      t.description.toLowerCase().includes(query) ||
      t.category.toLowerCase().includes(query)
    )
  }

  if (filters.type !== 'all') {
    result = result.filter(t => t.type === filters.type)
  }

  if (filters.category !== 'all') {
    result = result.filter(t => t.category === filters.category)
  }

  // Sorting
  result.sort((a, b) => {
    if (filters.sortBy === 'amount') {
      return filters.sortOrder === 'asc'
        ? a.amount - b.amount
        : b.amount - a.amount
    }
    // Default: sort by date
    return filters.sortOrder === 'asc'
      ? a.date.localeCompare(b.date)
      : b.date.localeCompare(a.date)
  })

  return result
}
