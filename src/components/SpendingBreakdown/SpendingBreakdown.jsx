/**
 * SpendingBreakdown.jsx
 *
 * Donut (Pie) chart showing expense breakdown by category.
 * Custom legend sits alongside the chart - no Recharts default legend.
 */

import React, { useState } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { useAppContext } from '../../context/AppContext'
import { getSpendingByCategory } from '../../utils/calculations'
import { formatCurrency } from '../../utils/formatters'
import { CATEGORY_COLORS } from '../../data/mockData'
import './SpendingBreakdown.css'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null
  const { category, amount, percentage } = payload[0].payload
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip__title">{category}</div>
      <div className="chart-tooltip__row">
        <span className="chart-tooltip__name">Spent</span>
        <span className="chart-tooltip__value">{formatCurrency(amount)}</span>
      </div>
      <div className="chart-tooltip__row">
        <span className="chart-tooltip__name">Share</span>
        <span className="chart-tooltip__value">{percentage.toFixed(1)}%</span>
      </div>
    </div>
  )
}

export default function SpendingBreakdown() {
  const { state } = useAppContext()
  const data = getSpendingByCategory(state.transactions.filter(t => t.type === 'expense'))
  const [activeIndex, setActiveIndex] = useState(null)

  if (data.length === 0) {
    return (
      <div className="chart-card">
        <div className="chart-card__header">
          <div>
            <h2 className="chart-card__title">Spending Breakdown</h2>
            <p className="chart-card__subtitle">Expenses by category</p>
          </div>
        </div>
        <div className="chart-card__empty">No expense data available</div>
      </div>
    )
  }

  return (
    <div className="chart-card">
      <div className="chart-card__header">
        <div>
          <h2 className="chart-card__title">Spending Breakdown</h2>
          <p className="chart-card__subtitle">Expenses by category</p>
        </div>
      </div>

      <div className="breakdown__body">
        {/* Donut chart */}
        <div className="breakdown__chart">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={data}
                dataKey="amount"
                nameKey="category"
                cx="50%"
                cy="50%"
                innerRadius="65%"
                outerRadius="90%"
                paddingAngle={2}
                onMouseEnter={(_, index) => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell
                    key={entry.category}
                    fill={CATEGORY_COLORS[entry.category] || '#999'}
                    opacity={activeIndex === null || activeIndex === index ? 1 : 0.3}
                    style={{ cursor: 'pointer', transition: 'opacity 0.2s ease, transform 0.2s ease' }}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Dynamic center label */}
          <div className="breakdown__center">
            <span className="breakdown__center-label">
              {activeIndex !== null ? data[activeIndex].category : 'Total'}
            </span>
            <span className="breakdown__center-value">
              {formatCurrency(
                activeIndex !== null
                  ? data[activeIndex].amount
                  : data.reduce((s, d) => s + d.amount, 0)
              )}
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="breakdown__legend">
          {data.map((entry, index) => (
            <div
              key={entry.category}
              className={`breakdown__legend-item ${activeIndex === index ? 'breakdown__legend-item--active' : ''}`}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <span
                className="breakdown__legend-dot"
                style={{ background: CATEGORY_COLORS[entry.category] || '#999' }}
              />
              <span className="breakdown__legend-name">{entry.category}</span>
              <span className="breakdown__legend-pct">{entry.percentage.toFixed(1)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
