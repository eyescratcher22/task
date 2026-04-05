/**
 * SummaryCards.jsx
 *
 * Three cards at the top of the dashboard:
 *   1. Total Balance
 *   2. Total Income
 *   3. Total Expenses
 *
 * Each card shows the value, a trend indicator vs last month,
 * and a subtle icon. Clean, no fluff.
 */

import React from 'react'
import { useAppContext } from '../../context/AppContext'
import { formatCurrency } from '../../utils/formatters'
import {
  calcBalance,
  calcTotalIncome,
  calcTotalExpenses,
  getMonthlyTrend,
} from '../../utils/calculations'
import './SummaryCards.css'

// Calculate % change from last month to current month for a given metric
function getMonthlyChange(trend, key) {
  if (trend.length < 2) return null
  const current = trend[trend.length - 1]
  const previous = trend[trend.length - 2]
  if (!previous[key] || previous[key] === 0) return null
  return ((current[key] - previous[key]) / previous[key]) * 100
}

const TrendBadge = ({ value }) => {
  if (value === null) return null
  const isUp = value > 0
  const isNeutral = Math.abs(value) < 0.5
  return (
    <span className={`trend-badge ${isNeutral ? 'trend-badge--neutral' : isUp ? 'trend-badge--up' : 'trend-badge--down'}`}>
      {!isNeutral && (
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          {isUp
            ? <polyline points="18 15 12 9 6 15" />
            : <polyline points="6 9 12 15 18 9" />
          }
        </svg>
      )}
      {Math.abs(value).toFixed(1)}%
    </span>
  )
}

export default function SummaryCards() {
  const { state } = useAppContext()
  const { transactions } = state

  const balance = calcBalance(transactions)
  const income = calcTotalIncome(transactions)
  const expenses = calcTotalExpenses(transactions)
  const trend = getMonthlyTrend(transactions)

  const incomeChange = getMonthlyChange(trend, 'income')
  const expenseChange = getMonthlyChange(trend, 'expenses')

  const cards = [
    {
      id: 'balance',
      label: 'Total Balance',
      value: formatCurrency(balance),
      subLabel: 'All time net',
      trendValue: null,
      isNegative: balance < 0,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" />
        </svg>
      ),
      accentClass: 'card--balance',
    },
    {
      id: 'income',
      label: 'Total Income',
      value: formatCurrency(income),
      subLabel: 'vs last month',
      trendValue: incomeChange,
      // Income trend going up is positive
      isPositiveTrend: true,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      ),
      accentClass: 'card--income',
    },
    {
      id: 'expenses',
      label: 'Total Expenses',
      value: formatCurrency(expenses),
      subLabel: 'vs last month',
      trendValue: expenseChange,
      // Expense trend going up is negative
      isPositiveTrend: false,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
          <polyline points="17 18 23 18 23 12" />
        </svg>
      ),
      accentClass: 'card--expense',
    },
  ]

  return (
    <div className="summary-cards">
      {cards.map(card => (
        <div key={card.id} className={`summary-card ${card.accentClass}`}>
          <div className="summary-card__header">
            <span className="summary-card__label">{card.label}</span>
            <span className="summary-card__icon">{card.icon}</span>
          </div>

          <div className={`summary-card__value ${card.isNegative ? 'summary-card__value--negative' : ''}`}>
            {card.value}
          </div>

          <div className="summary-card__footer">
            <span className="summary-card__sub-label">{card.subLabel}</span>
            {card.trendValue !== null && (
              <TrendBadge value={card.isPositiveTrend ? card.trendValue : -card.trendValue} />
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
