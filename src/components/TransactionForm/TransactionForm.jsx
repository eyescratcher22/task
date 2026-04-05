/**
 * TransactionForm.jsx
 * Modal form for adding and editing transactions (Admin only).
 *
 * Handles:
 * - Add mode (new transaction from scratch)
 * - Edit mode (pre-filled from editingTransaction in state)
 * - Basic field validation
 * - Closes on backdrop click or Escape key
 */

import React, { useState, useEffect, useRef } from 'react'
import { useAppContext } from '../../context/AppContext'
import { CATEGORIES } from '../../data/mockData'
import './TransactionForm.css'

const EMPTY_FORM = {
  description: '',
  amount: '',
  date: new Date().toISOString().split('T')[0],
  type: 'expense',
  category: 'Food & Dining',
}

export default function TransactionForm() {
  const { state, dispatch } = useAppContext()
  const { showTransactionForm, editingTransaction } = state

  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const firstInputRef = useRef(null)

  // Pre-fill if editing an existing transaction
  useEffect(() => {
    if (editingTransaction) {
      setForm({
        description: editingTransaction.description,
        amount: String(editingTransaction.amount),
        date: editingTransaction.date,
        type: editingTransaction.type,
        category: editingTransaction.category,
      })
    } else {
      setForm(EMPTY_FORM)
    }
    setErrors({})
  }, [editingTransaction, showTransactionForm])

  // Focus first input when modal opens
  useEffect(() => {
    if (showTransactionForm) {
      setTimeout(() => firstInputRef.current?.focus(), 100)
    }
  }, [showTransactionForm])

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const close = () => dispatch({ type: 'CLOSE_TRANSACTION_FORM' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    // Clear that field's error on change
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.description.trim()) newErrors.description = 'Description is required'
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) {
      newErrors.amount = 'Enter a valid positive amount'
    }
    if (!form.date) newErrors.date = 'Date is required'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    const payload = {
      ...form,
      amount: parseFloat(Number(form.amount).toFixed(2)),
    }

    if (editingTransaction) {
      dispatch({ type: 'EDIT_TRANSACTION', payload: { ...payload, id: editingTransaction.id } })
    } else {
      dispatch({ type: 'ADD_TRANSACTION', payload })
    }
  }

  if (!showTransactionForm) return null

  const isEditing = Boolean(editingTransaction)

  return (
    <div className="modal-backdrop" onClick={close} role="dialog" aria-modal="true" aria-label={isEditing ? 'Edit Transaction' : 'Add Transaction'}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal__header">
          <h2 className="modal__title">{isEditing ? 'Edit Transaction' : 'New Transaction'}</h2>
          <button className="modal__close" onClick={close} aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form className="modal__body" onSubmit={handleSubmit} noValidate>
          {/* Description */}
          <div className="form-field">
            <label className="form-field__label" htmlFor="txn-description">Description</label>
            <input
              ref={firstInputRef}
              type="text"
              id="txn-description"
              name="description"
              className={`form-field__input ${errors.description ? 'form-field__input--error' : ''}`}
              placeholder="e.g. Grocery run, Monthly salary"
              value={form.description}
              onChange={handleChange}
              maxLength={100}
            />
            {errors.description && <span className="form-field__error">{errors.description}</span>}
          </div>

          {/* Amount + Type (side by side) */}
          <div className="form-row">
            <div className="form-field">
              <label className="form-field__label" htmlFor="txn-amount">Amount (₹)</label>
              <input
                type="number"
                id="txn-amount"
                name="amount"
                className={`form-field__input ${errors.amount ? 'form-field__input--error' : ''}`}
                placeholder="0.00"
                value={form.amount}
                onChange={handleChange}
                min="0.01"
                step="0.01"
              />
              {errors.amount && <span className="form-field__error">{errors.amount}</span>}
            </div>

            <div className="form-field">
              <label className="form-field__label" htmlFor="txn-type">Type</label>
              <select
                id="txn-type"
                name="type"
                className="form-field__input"
                value={form.type}
                onChange={handleChange}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
          </div>

          {/* Date */}
          <div className="form-field">
            <label className="form-field__label" htmlFor="txn-date">Date</label>
            <input
              type="date"
              id="txn-date"
              name="date"
              className={`form-field__input ${errors.date ? 'form-field__input--error' : ''}`}
              value={form.date}
              onChange={handleChange}
              max={new Date().toISOString().split('T')[0]}
            />
            {errors.date && <span className="form-field__error">{errors.date}</span>}
          </div>

          {/* Category */}
          <div className="form-field">
            <label className="form-field__label" htmlFor="txn-category">Category</label>
            <select
              id="txn-category"
              name="category"
              className="form-field__input"
              value={form.category}
              onChange={handleChange}
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Actions */}
          <div className="modal__footer">
            <button type="button" className="btn btn--ghost" onClick={close}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              {isEditing ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
