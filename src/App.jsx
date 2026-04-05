/**
 * App.jsx
 *
 * Root component. Sets up the app shell:
 *   - AppProvider wrapping everything for global state
 *   - Header (sticky top)
 *   - Sidebar (desktop left / mobile bottom)
 *   - Main content area switching between tabs
 *   - TransactionForm modal (portal-style, shown on demand)
 */

import React from 'react'
import { AppProvider, useAppContext } from './context/AppContext'

import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import SummaryCards from './components/SummaryCards/SummaryCards'
import BalanceTrend from './components/BalanceTrend/BalanceTrend'
import SpendingBreakdown from './components/SpendingBreakdown/SpendingBreakdown'
import TransactionList from './components/TransactionList/TransactionList'
import TransactionForm from './components/TransactionForm/TransactionForm'
import Insights from './components/Insights/Insights'

import QuickTransfer from './components/QuickTransfer/QuickTransfer'
import RecentActivity from './components/RecentActivity/RecentActivity'
import './App.css'

// Inner shell — needs access to context (must be inside AppProvider)
function AppShell() {
  const { state } = useAppContext()
  const { activeTab } = state

  return (
    <div className="app-layout">
      <Header />

      <div className="app-body">
        <Sidebar />

        <main className="app-main" id="main-content">
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'transactions' && <TransactionList />}
          {activeTab === 'insights' && <Insights />}
        </main>
      </div>

      {/* Modal is rendered here — always in the tree but hidden via state */}
      <TransactionForm />
    </div>
  )
}

// Dashboard view — composed from charts + widgets + summary components
function DashboardView() {
  return (
    <div className="dashboard">
      <div className="dashboard__header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Your financial overview at a glance</p>
      </div>

      {/* Summary cards row (top) */}
      <SummaryCards />

      {/* Main complex grid */}
      <div className="dashboard__grid">
        <div className="dashboard__grid-main">
          <BalanceTrend />
          <div className="dashboard__grid-sub">
            <SpendingBreakdown />
            <QuickTransfer />
          </div>
        </div>
        <div className="dashboard__grid-side">
          <RecentActivity />
        </div>
      </div>
    </div>
  )
}

// Root export — AppProvider wraps everything
export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  )
}
