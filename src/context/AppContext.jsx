/**
 * AppContext.jsx
 *
 * Central state management for FinTrack.
 * Using React Context + useReducer - the right tool for this scale.
 * Redux would be overkill here; a simple useState per component
 * would make state sharing messy. This sits comfortably in the middle.
 */

import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { transactions as initialTransactions } from '../data/mockData'

// ─────────────────────────────────────────────────────
// INITIAL STATE
// ─────────────────────────────────────────────────────

const defaultState = {
  transactions: initialTransactions,
  role: 'viewer',              // 'viewer' | 'admin'
  theme: 'light',             // 'light' | 'dark'
  activeTab: 'dashboard',     // 'dashboard' | 'transactions' | 'insights'
  filters: {
    search: '',
    type: 'all',              // 'all' | 'income' | 'expense'
    category: 'all',
    sortBy: 'date',           // 'date' | 'amount'
    sortOrder: 'desc',        // 'asc' | 'desc'
  },
  // Which transaction is being edited (null = add mode)
  editingTransaction: null,
  showTransactionForm: false,
}

// ─────────────────────────────────────────────────────
// REDUCER
// ─────────────────────────────────────────────────────

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload }

    case 'SET_THEME':
      return { ...state, theme: action.payload }

    case 'SET_ACTIVE_TAB':
      return { ...state, activeTab: action.payload }

    case 'SET_FILTER':
      return {
        ...state,
        filters: { ...state.filters, [action.key]: action.value },
      }

    case 'RESET_FILTERS':
      return { ...state, filters: defaultState.filters }

    case 'ADD_TRANSACTION': {
      const newTxn = {
        ...action.payload,
        id: `txn_${Date.now()}`,  // Simple ID - good enough for mock data
      }
      return {
        ...state,
        transactions: [newTxn, ...state.transactions],
        showTransactionForm: false,
        editingTransaction: null,
      }
    }

    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
        showTransactionForm: false,
        editingTransaction: null,
      }

    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
      }

    case 'OPEN_TRANSACTION_FORM':
      return {
        ...state,
        showTransactionForm: true,
        editingTransaction: action.payload || null,  // null = add new
      }

    case 'CLOSE_TRANSACTION_FORM':
      return {
        ...state,
        showTransactionForm: false,
        editingTransaction: null,
      }

    case 'LOAD_TRANSACTIONS':
      return { ...state, transactions: action.payload }

    default:
      return state
  }
}

// ─────────────────────────────────────────────────────
// CONTEXT + PROVIDER
// ─────────────────────────────────────────────────────

const AppContext = createContext(null)

export function AppProvider({ children }) {
  // Try to restore persisted state from localStorage on first load
  const getInitialState = () => {
    try {
      const savedTransactions = localStorage.getItem('fintrack_transactions')
      const savedTheme = localStorage.getItem('fintrack_theme')
      const savedRole = localStorage.getItem('fintrack_role')

      return {
        ...defaultState,
        transactions: savedTransactions ? JSON.parse(savedTransactions) : initialTransactions,
        theme: savedTheme || 'light',
        role: savedRole || 'viewer',
      }
    } catch {
      // If localStorage fails (private mode, etc.), just use defaults
      return defaultState
    }
  }

  const [state, dispatch] = useReducer(reducer, null, getInitialState)

  // Persist key state to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('fintrack_transactions', JSON.stringify(state.transactions))
      localStorage.setItem('fintrack_theme', state.theme)
      localStorage.setItem('fintrack_role', state.role)
    } catch {
      // Silently fail - the app still works without persistence
    }
  }, [state.transactions, state.theme, state.role])

  // Apply theme to document root so CSS variables kick in
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme)
  }, [state.theme])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

// ─────────────────────────────────────────────────────
// CUSTOM HOOK
// ─────────────────────────────────────────────────────

/**
 * useAppContext - the only way components should access global state.
 * Throwing an error here catches the case where someone forgets
 * to wrap with AppProvider.
 */
export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}
