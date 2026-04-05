/**
 * TransactionList.jsx
 * Full transactions view with filters, list, pagination, and admin controls.
 */

import React, { useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import { applyFilters } from '../../utils/calculations'
import { exportToCSV } from '../../utils/formatters'
import TransactionFilters from './TransactionFilters'
import TransactionRow from './TransactionRow'
import EmptyState from '../EmptyState/EmptyState'
import './TransactionList.css'

const PAGE_SIZE = 15

export default function TransactionList() {
  const { state, dispatch } = useAppContext()
  const { transactions, filters, role } = state
  const [page, setPage] = useState(1)

  // Apply filters whenever transactions or filter settings change
  const filtered = applyFilters(transactions, filters)

  // Paginate
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const visible = filtered.slice(0, page * PAGE_SIZE)
  const hasMore = page * PAGE_SIZE < filtered.length

  const handleAddClick = () => {
    dispatch({ type: 'OPEN_TRANSACTION_FORM', payload: null })
  }

  const handleExport = () => {
    exportToCSV(filtered, 'fintrack-transactions.csv')
  }

  return (
    <div className="txn-list-page">
      {/* Page header */}
      <div className="txn-list-page__header">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">
            {filtered.length} of {transactions.length} transactions
          </p>
        </div>
        <div className="txn-list-page__actions">
          {role === 'admin' && (
            <>
              <button
                className="btn btn--ghost"
                onClick={handleExport}
                title="Export filtered transactions as CSV"
                id="export-csv-btn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Export CSV
              </button>
              <button
                className="btn btn--primary"
                onClick={handleAddClick}
                id="add-transaction-btn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Add Transaction
              </button>
            </>
          )}
        </div>
      </div>

      {/* Filters */}
      <TransactionFilters />

      {/* List */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No transactions found"
          message="Try adjusting your search or filters."
          action={
            state.filters.search || state.filters.type !== 'all' || state.filters.category !== 'all'
              ? { label: 'Reset Filters', onClick: () => dispatch({ type: 'RESET_FILTERS' }) }
              : role === 'admin'
              ? { label: 'Add Transaction', onClick: handleAddClick }
              : null
          }
        />
      ) : (
        <>
          {/* Column headers */}
          <div className="txn-table">
            <div className="txn-table__header">
              <span>Description</span>
              <span>Date</span>
              <span>Amount</span>
              <span>Type</span>
              {role === 'admin' && <span>Actions</span>}
            </div>

            <div className="txn-table__body">
              {visible.map(txn => (
                <TransactionRow key={txn.id} transaction={txn} />
              ))}
            </div>
          </div>

          {/* Load more */}
          {hasMore && (
            <div className="txn-list-page__load-more">
              <button
                className="btn btn--ghost"
                onClick={() => setPage(p => p + 1)}
              >
                Show more ({filtered.length - visible.length} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
