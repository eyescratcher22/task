import React from 'react'
import { useAppContext } from '../../context/AppContext'
import { formatCurrency, formatDate } from '../../utils/formatters'
import './RecentActivity.css'

export default function RecentActivity() {
  const { state } = useAppContext()
  // Grab the 5 most recent transactions
  const recentTransactions = state.transactions.slice(0, 5)

  if (recentTransactions.length === 0) {
    return (
      <section className="recent-activity">
        <h2 className="recent-activity__title">Recent Activity</h2>
        <div className="recent-activity__empty">No recent activity</div>
      </section>
    )
  }

  return (
    <section className="recent-activity">
      <div className="recent-activity__header">
        <h2 className="recent-activity__title">Recent Activity</h2>
      </div>
      <div className="recent-activity__list">
        {recentTransactions.map(tx => (
          <div key={tx.id} className="recent-activity__item">
            <div className="recent-activity__info">
              <span className="recent-activity__desc">{tx.description}</span>
              <span className="recent-activity__date">{formatDate(tx.date)}</span>
            </div>
            <div className={`recent-activity__amount ${tx.type === 'expense' ? 'recent-activity__amount--expense' : 'recent-activity__amount--income'}`}>
              {tx.type === 'expense' ? '-' : '+'}{formatCurrency(tx.amount)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
