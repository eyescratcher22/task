/**
 * BalanceTrend.jsx
 *
 * Area chart showing income vs expenses month-over-month.
 * Uses Recharts AreaChart with gradient fills.
 * Responsive - adjusts to container width automatically.
 */

import React from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { useAppContext } from '../../context/AppContext'
import { getMonthlyTrend } from '../../utils/calculations'
import { formatMonthAbbr } from '../../utils/formatters'
import './BalanceTrend.css'

// Custom tooltip so we control how it looks
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null

  const formatINR = (val) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val)

  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip__title">{label}</div>
      {payload.map(entry => (
        <div key={entry.name} className="chart-tooltip__row">
          <span
            className="chart-tooltip__dot"
            style={{ background: entry.color }}
          />
          <span className="chart-tooltip__name">{entry.name}</span>
          <span className="chart-tooltip__value">{formatINR(entry.value)}</span>
        </div>
      ))}
    </div>
  )
}

export default function BalanceTrend() {
  const { state } = useAppContext()
  const rawTrend = getMonthlyTrend(state.transactions)

  // Add readable month labels
  const data = rawTrend.map(row => ({
    ...row,
    monthLabel: formatMonthAbbr(row.month),
  }))

  const isEmpty = data.length === 0

  return (
    <div className="chart-card">
      <div className="chart-card__header">
        <div>
          <h2 className="chart-card__title">Balance Trend</h2>
          <p className="chart-card__subtitle">Income vs expenses over time</p>
        </div>
      </div>

      {isEmpty ? (
        <div className="chart-card__empty">No data to display</div>
      ) : (
        <div className="chart-card__body">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={data} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--income)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="var(--income)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--expense)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="var(--expense)" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--border-subtle)"
                vertical={false}
              />

              <XAxis
                dataKey="monthLabel"
                tick={{ fontSize: 12, fill: 'var(--text-tertiary)', fontFamily: 'Inter' }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                tick={{ fontSize: 11, fill: 'var(--text-tertiary)', fontFamily: 'Inter' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              />

              <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'var(--border-default)', strokeWidth: 1 }} />

              <Legend
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: '12px', paddingTop: '12px', color: 'var(--text-secondary)', fontFamily: 'Inter' }}
              />

              <Area
                type="monotone"
                dataKey="income"
                name="Income"
                stroke="var(--income)"
                strokeWidth={2}
                fill="url(#incomeGrad)"
                dot={false}
                activeDot={{ r: 5, fill: 'var(--income)', stroke: 'var(--bg-surface)', strokeWidth: 2 }}
              />
              <Area
                type="monotone"
                dataKey="expenses"
                name="Expenses"
                stroke="var(--expense)"
                strokeWidth={2}
                fill="url(#expenseGrad)"
                dot={false}
                activeDot={{ r: 5, fill: 'var(--expense)', stroke: 'var(--bg-surface)', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}
