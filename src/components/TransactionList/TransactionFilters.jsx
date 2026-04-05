/**
 * TransactionFilters.jsx
 * Filter bar for the transactions list.
 * All filter state lives in AppContext — this component just reads/dispatches.
 */

import React from 'react'
import { useAppContext } from '../../context/AppContext'
import { CATEGORIES } from '../../data/mockData'
import './TransactionList.css'

export default function TransactionFilters() {
  const { state, dispatch } = useAppContext()
  const { filters } = state

  const setFilter = (key, value) => {
    dispatch({ type: 'SET_FILTER', key, value })
  }

  const hasActiveFilters =
    filters.search !== '' ||
    filters.type !== 'all' ||
    filters.category !== 'all'

  return (
    <div className="filters">
      {/* Search input */}
      <div className="filters__search-wrap">
        <svg className="filters__search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          className="filters__search"
          placeholder="Search transactions..."
          value={filters.search}
          onChange={e => setFilter('search', e.target.value)}
          id="txn-search"
          aria-label="Search transactions"
        />
        {filters.search && (
          <button
            className="filters__clear-search"
            onClick={() => setFilter('search', '')}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      {/* Type filter */}
      <select
        className="filters__select"
        value={filters.type}
        onChange={e => setFilter('type', e.target.value)}
        id="filter-type"
        aria-label="Filter by type"
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expenses</option>
      </select>

      {/* Category filter */}
      <select
        className="filters__select"
        value={filters.category}
        onChange={e => setFilter('category', e.target.value)}
        id="filter-category"
        aria-label="Filter by category"
      >
        <option value="all">All Categories</option>
        {CATEGORIES.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      {/* Sort */}
      <select
        className="filters__select"
        value={`${filters.sortBy}-${filters.sortOrder}`}
        onChange={e => {
          const [sortBy, sortOrder] = e.target.value.split('-')
          setFilter('sortBy', sortBy)
          setFilter('sortOrder', sortOrder)
        }}
        id="filter-sort"
        aria-label="Sort transactions"
      >
        <option value="date-desc">Newest First</option>
        <option value="date-asc">Oldest First</option>
        <option value="amount-desc">Highest Amount</option>
        <option value="amount-asc">Lowest Amount</option>
      </select>

      {/* Reset */}
      {hasActiveFilters && (
        <button
          className="filters__reset"
          onClick={() => dispatch({ type: 'RESET_FILTERS' })}
          title="Clear all filters"
        >
          Reset
        </button>
      )}
    </div>
  )
}
