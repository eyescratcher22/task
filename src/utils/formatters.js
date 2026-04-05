/**
 * formatters.js
 *
 * Pure utility functions for display formatting.
 * Keeping formatting logic here means components
 * stay clean and formatting is easy to test/update.
 */

/**
 * Format a number as Indian Rupees (₹) with commas.
 * Using Intl.NumberFormat so it handles edge cases properly.
 */
export function formatCurrency(amount, showSign = false) {
  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(amount))

  if (showSign && amount > 0) return `+${formatted}`
  if (showSign && amount < 0) return `-${formatted}`
  return formatted
}

/**
 * Format a date string (YYYY-MM-DD) to human-readable form.
 * e.g. "2026-03-28" → "Mar 28, 2026"
 */
export function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00')
  return new Intl.DateTimeFormat('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

/**
 * Short date - just month and day.
 * e.g. "2026-03-28" → "Mar 28"
 */
export function formatDateShort(dateStr) {
  const date = new Date(dateStr + 'T00:00:00')
  return new Intl.DateTimeFormat('en-IN', {
    month: 'short',
    day: 'numeric',
  }).format(date)
}

/**
 * Month + Year label.
 * e.g. "2026-03-28" → "March 2026"
 */
export function formatMonthYear(dateStr) {
  const date = new Date(dateStr + 'T00:00:00')
  return new Intl.DateTimeFormat('en-IN', {
    month: 'long',
    year: 'numeric',
  }).format(date)
}

/**
 * Abbreviated month name.
 * e.g. "2026-03" → "Mar"
 */
export function formatMonthAbbr(yearMonth) {
  const date = new Date(yearMonth + '-01T00:00:00')
  return new Intl.DateTimeFormat('en-IN', { month: 'short' }).format(date)
}

/**
 * Percentage display with sign.
 * e.g. 12.5 → "+12.5%", -8 → "-8.0%"
 */
export function formatPercent(value, decimals = 1) {
  const sign = value > 0 ? '+' : ''
  return `${sign}${value.toFixed(decimals)}%`
}

/**
 * Generate a downloadable CSV blob from transaction data.
 * Triggers browser download without any library.
 */
export function exportToCSV(transactions, filename = 'fintrack-transactions.csv') {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount (₹)']

  const rows = transactions.map(t => [
    t.date,
    `"${t.description.replace(/"/g, '""')}"`,  // escape quotes in description
    t.category,
    t.type,
    t.type === 'expense' ? `-${t.amount.toFixed(2)}` : t.amount.toFixed(2),
  ])

  const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n')
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', filename)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
