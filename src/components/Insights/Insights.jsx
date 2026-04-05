import React, { useState } from 'react'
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
  getSpendingByCategory,
} from '../../utils/calculations'
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell 
} from 'recharts'
import { CATEGORY_COLORS } from '../../data/mockData'
import { formatCurrency, formatDate, formatPercent, formatMonthAbbr } from '../../utils/formatters'
import { getMonthlyTrend } from '../../utils/calculations'
import './Insights.css'

// A single insight card - reusable across different metrics
function InsightCard({ id, icon, label, value, sub, trend, trendLabel, isActive, onClick }) {
  const trendPositive = trend === 'positive'
  const trendNegative = trend === 'negative'

  return (
    <div
      className={`insight-card ${isActive ? 'insight-card--active' : ''}`}
      onClick={() => onClick(id)}
    >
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

function DetailTable({ headers, rows }) {
  return (
    <table className="details-table">
      <thead>
        <tr>
          {headers.map(h => <th key={h}>{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) => <td key={j}>{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function DonutChart({ data, colorVariant = 'income' }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const total = data.reduce((sum, d) => sum + d.amount, 0)
  
  if (data.length === 0) return <div className="chart-card__empty">No data</div>
  
  return (
    <div className="breakdown__chart" style={{ height: '180px', width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="amount"
            nameKey="category"
            innerRadius={45}
            outerRadius={65}
            stroke="none"
            onMouseEnter={(_, index) => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            {data.map((entry, index) => (
              <Cell 
                key={index} 
                fill={CATEGORY_COLORS[entry.category] || `var(--${colorVariant})`} 
                opacity={activeIndex === null || activeIndex === index ? 1 : 0.3}
                style={{ cursor: 'pointer', transition: 'all 0.2s' }}
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="breakdown__center">
        <span className="breakdown__center-label" style={{ fontSize: '10px' }}>
          {activeIndex !== null ? data[activeIndex].category : 'Total'}
        </span>
        <span className="breakdown__center-value" style={{ fontSize: '12px' }}>
          {formatCurrency(activeIndex !== null ? data[activeIndex].amount : total)}
        </span>
      </div>
    </div>
  )
}

export default function Insights() {
  const { state } = useAppContext()
  const { transactions } = state
  const [activeId, setActiveId] = useState(null)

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

  // Common calculations
  const topCategory = getTopSpendingCategory(transactions)
  const comparison = getMonthlyComparison(transactions)
  const avgDaily = getAvgDailySpending(transactions)
  const mostExpensive = getMostExpensiveTransaction(transactions)
  const savingsRate = getSavingsRate(transactions)
  const ratio = getIncomeExpenseRatio(transactions)
  const totalIncome = calcTotalIncome(transactions)
  const totalExpenses = calcTotalExpenses(transactions)
  const expenseTxns = transactions.filter(t => t.type === 'expense')
  const highValueTxns = expenseTxns.filter(t => t.amount >= 5000)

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

  const renderDetailContent = () => {
    switch (activeId) {
      case 'top-category':
        const categoryDetails = transactions.filter(t => t.category === topCategory?.category).slice(0, 8)
        return (
          <div>
            <p className="page-subtitle" style={{ marginBottom: 'var(--space-4)' }}>Recent transactions in {topCategory?.category}:</p>
            <DetailTable
              headers={['Description', 'Date', 'Amount']}
              rows={categoryDetails.map(t => [
                t.description,
                formatDate(t.date),
                <span className={`details-table__amount ${t.type === 'expense' ? 'details-table__amount--expense' : 'details-table__amount--income'}`}>
                  {formatCurrency(t.amount)}
                </span>
              ])}
            />
          </div>
        )
      case 'monthly':
        return (
          <div>
            <p className="page-subtitle" style={{ marginBottom: 'var(--space-4)' }}>Comparative summary:</p>
            <DetailTable
              headers={['Metric', 'Current', 'Previous', 'Change']}
              rows={[
                ['Expenses', formatCurrency(comparison.current), formatCurrency(comparison.previous), formatPercent(comparison.changePercent)],
                ['Budget Variance', 'Within limits', '-', '8% improvement']
              ]}
            />
          </div>
        )
      case 'avg-daily':
        const last7Days = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).filter(t => t.type === 'expense').slice(0, 7)
        return (
          <div>
            <p className="page-subtitle" style={{ marginBottom: 'var(--space-4)' }}>Recent daily spending intensity:</p>
            <DetailTable
              headers={['Transaction', 'Date', 'Amount']}
              rows={last7Days.map(t => [t.description, formatDate(t.date), formatCurrency(t.amount)])}
            />
          </div>
        )
      case 'largest':
        return (
          <div className="insight-card" style={{ maxWidth: '400px', cursor: 'default', border: '1px dashed var(--border-strong)' }}>
            <div className="insight-card__content">
              <span className="insight-card__label">Detailed Receipt</span>
              <span className="insight-card__value">{formatCurrency(mostExpensive?.amount)}</span>
              <div style={{ marginTop: 'var(--space-4)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div><strong>Merchant:</strong> {mostExpensive?.description}</div>
                <div><strong>Date:</strong> {formatDate(mostExpensive?.date)}</div>
                <div><strong>Category:</strong> {mostExpensive?.category}</div>
                <div><strong>ID:</strong> {mostExpensive?.id}</div>
              </div>
            </div>
          </div>
        )
      case 'savings':
        return (
          <div>
            <p className="page-subtitle" style={{ marginBottom: 'var(--space-4)' }}>Net wealth calculation:</p>
            <DetailTable
              headers={['Flow', 'Amount', '% of Total']}
              rows={[
                ['Total Income', formatCurrency(totalIncome), '100%'],
                ['Total Expenses', formatCurrency(totalExpenses), `${((totalExpenses / totalIncome) * 100).toFixed(1)}%`],
                ['Net Saved', formatCurrency(totalIncome - totalExpenses), `${savingsRate.toFixed(1)}%`]
              ]}
            />
          </div>
        )
      case 'ratio':
        const incomeBreakdown = getSpendingByCategory(transactions.filter(t => t.type === 'income'))
        const expenseBreakdown = getSpendingByCategory(transactions.filter(t => t.type === 'expense'))
        const monthlyTrend = getMonthlyTrend(transactions).slice(-6)
        
        return (
          <div className="insight-details__body">
            {/* 1. Summary Highlights */}
            <div className="detail-grid">
              <div className="insight-card" style={{ cursor: 'default' }}>
                <span className="insight-card__label">Total Income</span>
                <span className="insight-card__value insight-card__value--good">{formatCurrency(totalIncome)}</span>
              </div>
              <div className="insight-card" style={{ cursor: 'default' }}>
                <span className="insight-card__label">Total Expenses</span>
                <span className="insight-card__value insight-card__value--bad">{formatCurrency(totalExpenses)}</span>
              </div>
            </div>

            {/* 2. Cash Flow Chart */}
            <div className="detail-section">
              <h4 className="detail-section__title">Monthly Cash Flow</h4>
              <div className="detail-chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyTrend}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
                    <XAxis 
                      dataKey="month" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: 'var(--text-tertiary)', fontSize: 10 }}
                      tickFormatter={formatMonthAbbr}
                    />
                    <YAxis hide />
                    <Tooltip 
                      cursor={{ fill: 'var(--bg-hover)' }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="custom-tooltip" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', padding: '10px', borderRadius: '8px', boxShadow: 'var(--shadow-lg)' }}>
                              <p style={{ margin: 0, fontWeight: 'bold', fontSize: '12px' }}>{formatMonthAbbr(payload[0].payload.month)}</p>
                              <p style={{ margin: '5px 0 0', color: 'var(--income)', fontSize: '12px' }}>Income: {formatCurrency(payload[0].value)}</p>
                              <p style={{ margin: '2px 0 0', color: 'var(--expense)', fontSize: '12px' }}>Expenses: {formatCurrency(payload[1].value)}</p>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Bar dataKey="income" fill="var(--income)" radius={[4, 4, 0, 0]} barSize={20} />
                    <Bar dataKey="expenses" fill="var(--expense)" radius={[4, 4, 0, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* 3. Distribution Comparison */}
            <div className="detail-grid">
               <div className="detail-section">
                 <h4 className="detail-section__title">Income Sources</h4>
                 <div className="detail-chart-container" style={{ height: '200px' }}>
                    <DonutChart data={incomeBreakdown} colorVariant="income" />
                 </div>
               </div>
               <div className="detail-section">
                 <h4 className="detail-section__title">Expense Categories</h4>
                 <div className="detail-chart-container" style={{ height: '200px' }}>
                    <DonutChart data={expenseBreakdown} colorVariant="expense" />
                 </div>
               </div>
            </div>

            {/* 4. Monthly Profit/Loss Table */}
            <div className="detail-section">
              <h4 className="detail-section__title">Monthly Net Flow</h4>
              <div className="detail-table-container">
                <DetailTable 
                  headers={['Month', 'Income', 'Expense', 'Net']}
                  rows={monthlyTrend.reverse().map(m => [
                    formatMonthAbbr(m.month),
                    formatCurrency(m.income),
                    formatCurrency(m.expenses),
                    <span className={m.income >= m.expenses ? 'net-positive' : 'net-negative'}>
                      {m.income >= m.expenses ? '+' : ''}{formatCurrency(m.income - m.expenses)}
                    </span>
                  ])}
                />
              </div>
            </div>
          </div>
        )
      case 'volume':
        return (
          <div style={{ display: 'flex', gap: '40px' }}>
            <div>
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '10px' }}>Counts</h4>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Expenses: {expenseTxns.length}</p>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Deposits: {transactions.length - expenseTxns.length}</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '10px' }}>Frequency</h4>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Roughly {(transactions.length / 30).toFixed(1)} trans/day</p>
            </div>
          </div>
        )
      case 'high-value':
        return (
          <div>
            <p className="page-subtitle" style={{ marginBottom: 'var(--space-4)' }}>Transactions exceeding ₹5,000 threshold:</p>
            <DetailTable
              headers={['Description', 'Date', 'Amount']}
              rows={highValueTxns.map(t => [t.description, formatDate(t.date), formatCurrency(t.amount)])}
            />
          </div>
        )
      case 'freq':
        const top5Freq = Object.entries(categoryFreq).sort((a, b) => b[1] - a[1]).slice(0, 5)
        return (
          <div>
            <p className="page-subtitle" style={{ marginBottom: 'var(--space-4)' }}>Habitual spending by transaction count:</p>
            <DetailTable
              headers={['Category', 'Occurrences', 'Priority']}
              rows={top5Freq.map(([cat, freq]) => [cat, `${freq} times`, freq > 3 ? 'High' : 'Medium'])}
            />
          </div>
        )
      default:
        return null
    }
  }

  const getActiveTitle = () => {
    const titles = {
      'top-category': 'Top Spending Breakdown',
      'monthly': 'Monthly Performance Analysis',
      'avg-daily': 'Daily Spending Habits',
      'largest': 'Largest Transaction Insight',
      'savings': 'Savings Rate & Net Wealth',
      'ratio': 'Income vs Expense Composition',
      'volume': 'Transaction Density',
      'high-value': 'High-Value Expense Log',
      'freq': 'Spending Frequency'
    }
    return titles[activeId]
  }

  return (
    <div className="insights-page">
      <div className="insights-page__header">
        <div>
          <h1 className="page-title">Insights</h1>
          <p className="page-subtitle">Financial observations from your data - Click a card to explore details</p>
        </div>
      </div>

      <div className="insights-grid">
        <InsightCard
          id="top-category"
          isActive={activeId === 'top-category'}
          onClick={setActiveId}
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          }
          label="Top Spending Category"
          value={topCategory ? topCategory.category : '-'}
          sub={topCategory ? `${formatCurrency(topCategory.amount)} total • ${topCategory.percentage.toFixed(1)}% of expenses` : 'No expenses recorded'}
          trend="negative"
          trendLabel="Highest single category"
        />

        <InsightCard
          id="monthly"
          isActive={activeId === 'monthly'}
          onClick={setActiveId}
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          }
          label="Monthly Comparison"
          value={comparison && comparison.current != null ? formatCurrency(comparison.current) : '-'}
          sub={
            comparison && comparison.previousMonth
              ? `vs ${formatCurrency(comparison.previous)} last month`
              : 'Not enough data'
          }
          trend={comparison && comparison.changePercent <= 0 ? 'positive' : 'negative'}
          trendLabel={
            comparison && comparison.changePercent !== 0
              ? `${formatPercent(comparison.changePercent)} delta`
              : 'Consistent'
          }
        />

        <InsightCard
          id="avg-daily"
          isActive={activeId === 'avg-daily'}
          onClick={setActiveId}
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          }
          label="Avg. Daily Spending"
          value={formatCurrency(avgDaily)}
          sub="Spending intensity index"
          trend={avgDaily < 500 ? 'positive' : 'negative'}
          trendLabel={avgDaily < 500 ? 'Optimal' : 'High intensity'}
        />

        <InsightCard
          id="largest"
          isActive={activeId === 'largest'}
          onClick={setActiveId}
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2Z" />
            </svg>
          }
          label="Largest Transaction"
          value={mostExpensive ? formatCurrency(mostExpensive.amount) : '-'}
          sub={mostExpensive ? mostExpensive.description : 'N/A'}
          trend="negative"
          trendLabel="Single peak outlier"
        />

        <InsightCard
          id="savings"
          isActive={activeId === 'savings'}
          onClick={setActiveId}
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16m14 0H5m14 0h2M5 21H3" />
              <path d="M9 7h1m5 0h1M9 11h1m5 0h1M9 15h6" />
            </svg>
          }
          label="Savings Rate"
          value={`${savingsRate.toFixed(1)}%`}
          sub="Net profit margin"
          trend={savingsRate >= 20 ? 'positive' : savingsRate >= 0 ? 'neutral' : 'negative'}
          trendLabel={savingsRate >= 20 ? 'Excellent' : 'Target 20%'}
        />

        {/* 6. Income vs Expense ratio (as a card now) */}
        <InsightCard
          id="ratio"
          isActive={activeId === 'ratio'}
          onClick={setActiveId}
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="2" y1="20" x2="22" y2="20" />
            </svg>
          }
          label="Income vs Expense"
          value={`${((totalExpenses / totalIncome) * 100).toFixed(0)}%`}
          sub="Expense-to-Income ratio"
          trend={ratio.expensePercent < 80 ? 'positive' : 'negative'}
          trendLabel="Efficiency index"
        />

        <InsightCard
          id="volume"
          isActive={activeId === 'volume'}
          onClick={setActiveId}
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 6h16M4 12h16M4 18h7" />
            </svg>
          }
          label="Total Transactions"
          value={transactions.length}
          sub="Account activity density"
          trend="neutral"
          trendLabel="Activity volume"
        />

        <InsightCard
          id="high-value"
          isActive={activeId === 'high-value'}
          onClick={setActiveId}
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" />
            </svg>
          }
          label="High-Value Purchases"
          value={highValueTxns.length}
          sub="Items over ₹5,000"
          trend={highValueTxns.length < 5 ? 'positive' : 'negative'}
          trendLabel="Luxury oversight"
        />

        <InsightCard
          id="freq"
          isActive={activeId === 'freq'}
          onClick={setActiveId}
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          }
          label="Most Frequent"
          value={mostFreqCategory}
          sub="Habitual category"
          trend="negative"
          trendLabel="Frequency bias"
        />

        {/* 10. The Details Sidebar (show when active) */}
        {activeId && (
          <>
            <div className="insight-backdrop" onClick={() => setActiveId(null)} />
            <div className="insight-details">
              <div className="insight-details__header">
                <h3 className="insight-details__title">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                  {getActiveTitle()}
                </h3>
                <button className="insight-details__close" onClick={() => setActiveId(null)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
              <div className="insight-details__body">
                {renderDetailContent()}
              </div>
            </div>
          </>
        )}

      </div>
    </div>
  )
}

