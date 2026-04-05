/**
 * EmptyState.jsx
 * Graceful fallback UI when there's no data to show.
 * Used in both the transaction list and potentially charts.
 */

import React from 'react'
import './EmptyState.css'

export default function EmptyState({ title, message, action }) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon" aria-hidden="true">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
          <line x1="8" y1="11" x2="14" y2="11" />
        </svg>
      </div>
      <h3 className="empty-state__title">{title || 'Nothing here'}</h3>
      {message && <p className="empty-state__message">{message}</p>}
      {action && (
        <button className="btn btn--ghost empty-state__action" onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  )
}
