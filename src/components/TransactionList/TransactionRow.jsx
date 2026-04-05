/**
 * TransactionRow.jsx
 * A single row in the transaction list.
 * Handles its own hover state but keeps edit/delete behind role checks.
 */

import React from 'react'
import { useAppContext } from '../../context/AppContext'
import { formatCurrency, formatDate } from '../../utils/formatters'
import { CATEGORY_COLORS } from '../../data/mockData'

export default function TransactionRow({ transaction }) {
  const { state, dispatch } = useAppContext()
  const { role } = state
  const { id, date, description, amount, type, category } = transaction

  const isIncome = type === 'income'

  const handleEdit = () => {
    dispatch({ type: 'OPEN_TRANSACTION_FORM', payload: transaction })
  }

  const handleDelete = () => {
    // Simple confirm — in a real app you'd use a custom modal
    if (window.confirm(`Delete "${description}"?`)) {
      dispatch({ type: 'DELETE_TRANSACTION', payload: id })
    }
  }

  return (
    <div className="txn-row">
      {/* Category dot + description */}
      <div className="txn-row__main">
        <span
          className="txn-row__dot"
          style={{ background: CATEGORY_COLORS[category] || '#999' }}
          aria-hidden="true"
        />
        <div className="txn-row__info">
          <span className="txn-row__description">{description}</span>
          <span className="txn-row__category">{category}</span>
        </div>
      </div>

      {/* Date */}
      <div className="txn-row__date">{formatDate(date)}</div>

      {/* Amount */}
      <div className={`txn-row__amount ${isIncome ? 'txn-row__amount--income' : 'txn-row__amount--expense'}`}>
        {isIncome ? '+' : '−'}{formatCurrency(amount)}
      </div>

      {/* Type badge */}
      <div className={`txn-row__type ${isIncome ? 'txn-row__type--income' : 'txn-row__type--expense'}`}>
        {isIncome ? 'Income' : 'Expense'}
      </div>

      {/* Admin actions */}
      {role === 'admin' && (
        <div className="txn-row__actions">
          <button
            className="txn-row__btn txn-row__btn--edit"
            onClick={handleEdit}
            aria-label={`Edit ${description}`}
            title="Edit"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
          <button
            className="txn-row__btn txn-row__btn--delete"
            onClick={handleDelete}
            aria-label={`Delete ${description}`}
            title="Delete"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}
