/**
 * Insights.jsx
 *
 * Six insight cards derived from transaction data.
 * Each card shows a single metric with context — not just a number,
 * but what it means and whether it's good or bad.
 */

import React from 'react'
import { useAppContext } from '../../context/AppContext'
import {
  getTopSpendingCategory,
  getMonthlyComparison,
  getAvgDailySpending,
  getMostExpensiveTransaction,
  getSavingsRate,
  getIncomeExpenseRatio,
  calcTotalIncome,
  calcTotalExpenses,
} from '../../utils/calculations'
import { formatCurrency, formatDate, formatPercent, formatMonthAbbr } from '../../utils/formatters'
import './Insights.css'

// A single insight card — reusable across different metrics
function InsightCard({ icon, label, value, sub, trend, trendLabel }) {
  const trendPositive = trend === 'positive'
  const trendNegative = trend === 'negative'

  return (
    <div className="insight-card">
      <div className="insight-card__icon-wrap">
        {icon}
      </div>
      <div className="insight-card__content">
        <span className="insight-card__label">{label}</span>
        <span className={`insight-card__value ${trendNegative ? 'insight-card__value--bad' : trendPositive ? 'insight-card__value--good' : ''}`}>
          {value}
        </span>
        {sub && <span className="insight-card__sub">{sub}</span>}
        {trendLabel && (
          <span className={`insight-card__trend ${trendPositive ? 'insight-card__trend--up' : trendNegative ? 'insight-card__trend--down' : ''}`}>
            {trendLabel}
          </span>
        )}
      </div>
    </div>
  )
}

export default function Insights() {
  const { state } = useAppContext()
  const { transactions } = state

  if (transactions.length === 0) {
    return (
      <div className="insights-page">
        <div className="insights-page__header">
          <h1 className="page-title">Insights</h1>
          <p className="page-subtitle">Financial observations from your data</p>
        </div>
        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>
          No transactions yet. Add some data to see insights.
        </p>
      </div>
    )
  }

  const topCategory = getTopSpendingCategory(transactions)
  const comparison = getMonthlyComparison(transactions)
  const avgDaily = getAvgDailySpending(transactions)
  const mostExpensive = getMostExpensiveTransaction(transactions)
  const savingsRate = getSavingsRate(transactions)
  const ratio = getIncomeExpenseRatio(transactions)
  const totalIncome = calcTotalIncome(transactions)
  const totalExpenses = calcTotalExpenses(transactions)

  // Extra insight calculations
  const expenseTxns = transactions.filter(t => t.type === 'expense')
  const highValueCount = expenseTxns.filter(t => t.amount >= 5000).length
  
  const categoryFreq = {}
  expenseTxns.forEach(t => { categoryFreq[t.category] = (categoryFreq[t.category] || 0) + 1 })
  let mostFreqCategory = 'None'
  let maxFreq = 0
  for (const cat in categoryFreq) {
    if (categoryFreq[cat] > maxFreq) {
      maxFreq = categoryFreq[cat]
      mostFreqCategory = cat
    }
  }

  return (
    <div className="insights-page">
      <div className="insights-page__header">
        <div>
          <h1 className="page-title">Insights</h1>
          <p className="page-subtitle">Financial observations from your data</p>
        </div>
      </div>

      <div className="insights-grid">

        {/* 1. Top spending category */}
        <InsightCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          }
          label="Top Spending Category"
          value={topCategory ? topCategory.category : '—'}
          sub={topCategory ? `${formatCurrency(topCategory.amount)} total • ${topCategory.percentage.toFixed(1)}% of expenses` : 'No expenses recorded'}
          trend="negative"
          trendLabel="Highest single category"
        />

        {/* 2. Monthly comparison */}
        <InsightCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          }
          label="Monthly Comparison"
          value={comparison && comparison.current != null ? formatCurrency(comparison.current) : '—'}
          sub={
            comparison && comparison.previousMonth
              ? `vs ${formatCurrency(comparison.previous)} last month (${formatMonthAbbr(comparison.previousMonth)})`
              : 'Not enough data'
          }
          trend={comparison && comparison.changePercent <= 0 ? 'positive' : 'negative'}
          trendLabel={
            comparison && comparison.changePercent !== 0
              ? `${formatPercent(comparison.changePercent)} vs last month`
              : 'Same as last month'
          }
        />


        {/* 3. Average daily spending */}
        <InsightCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          }
          label="Avg. Daily Spending"
          value={formatCurrency(avgDaily)}
          sub="Based on your full expense history"
          trend={avgDaily < 500 ? 'positive' : 'negative'}
          trendLabel={avgDaily < 500 ? 'Within healthy range' : 'Consider reviewing daily habits'}
        />

        {/* 4. Most expensive transaction */}
        <InsightCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2Z" />
            </svg>
          }
          label="Largest Transaction"
          value={mostExpensive ? formatCurrency(mostExpensive.amount) : '—'}
          sub={mostExpensive ? `${mostExpensive.description} · ${formatDate(mostExpensive.date)}` : 'No expenses yet'}
          trend="negative"
          trendLabel={mostExpensive ? mostExpensive.category : ''}
        />

        {/* 5. Savings rate */}
        <InsightCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16m14 0H5m14 0h2M5 21H3" />
              <path d="M9 7h1m5 0h1M9 11h1m5 0h1M9 15h6" />
            </svg>
          }
          label="Savings Rate"
          value={`${savingsRate.toFixed(1)}%`}
          sub={`You saved ${formatCurrency(totalIncome - totalExpenses)} out of ${formatCurrency(totalIncome)} earned`}
          trend={savingsRate >= 20 ? 'positive' : savingsRate >= 0 ? 'neutral' : 'negative'}
          trendLabel={savingsRate >= 20 ? 'Excellent saving habit' : savingsRate >= 0 ? 'Aim for 20%+ savings' : 'Spending exceeded income'}
        />

        {/* 6. Income vs Expense ratio */}
        <div className="insight-card insight-card--ratio">
          <div className="insight-card__icon-wrap">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
              <line x1="2" y1="20" x2="22" y2="20" />
            </svg>
          </div>
          <div className="insight-card__content">
            <span className="insight-card__label">Income vs Expense Ratio</span>
            <div className="ratio-bar">
              <div
                className="ratio-bar__income"
                style={{ width: `${ratio.incomePercent}%` }}
                title={`Income: ${ratio.incomePercent.toFixed(1)}%`}
              />
              <div
                className="ratio-bar__expense"
                style={{ width: `${ratio.expensePercent}%` }}
                title={`Expenses: ${ratio.expensePercent.toFixed(1)}%`}
              />
            </div>
            <div className="ratio-labels">
              <span className="ratio-label ratio-label--income">
                <span className="ratio-label__dot" />
                Income {ratio.incomePercent.toFixed(0)}%
              </span>
              <span className="ratio-label ratio-label--expense">
                Expenses {ratio.expensePercent.toFixed(0)}%
                <span className="ratio-label__dot" />
              </span>
            </div>
          </div>
        </div>

        {/* 7. Transaction Volume */}
        <InsightCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 6h16M4 12h16M4 18h7" />
            </svg>
          }
          label="Total Transactions"
          value={transactions.length}
          sub={`${transactions.filter(t => t.type === 'income').length} deposits, ${expenseTxns.length} payments`}
          trend="neutral"
          trendLabel="All-time volume"
        />

        {/* 8. High Value Purchases */}
        <InsightCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" />
            </svg>
          }
          label="High-Value Purchases"
          value={highValueCount}
          sub="Transactions over ₹5k"
          trend={highValueCount < 5 ? 'positive' : 'negative'}
          trendLabel={highValueCount < 5 ? 'Controlled spending' : 'Multiple large expenses'}
        />

        {/* 9. Most Frequent Expense */}
        <InsightCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          }
          label="Most Frequent Expense"
          value={mostFreqCategory}
          sub={`${maxFreq} separate transactions`}
          trend="negative"
          trendLabel="Top frequency category"
        />

      </div>
    </div>
  )
}
