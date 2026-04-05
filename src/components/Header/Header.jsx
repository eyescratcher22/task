/**
 * Header.jsx
 * Top navigation bar — app logo, role switcher, theme toggle.
 */

import React from 'react'
import { useAppContext } from '../../context/AppContext'
import RoleSwitch from '../RoleSwitch/RoleSwitch'
import ThemeToggle from '../ThemeToggle/ThemeToggle'
import './Header.css'

export default function Header() {
  const { state } = useAppContext()

  return (
    <header className="header">
      <div className="header__logo">
        <span className="header__logo-mark">F</span>
        <span className="header__logo-text">FinTrack</span>
      </div>

      <div className="header__right">
        <div className="header__role-badge" data-role={state.role}>
          <span className="header__role-dot" />
          <span className="header__role-label">
            {state.role === 'admin' ? 'Admin' : 'Viewer'}
          </span>
        </div>
        <RoleSwitch />
        <ThemeToggle />
      </div>
    </header>
  )
}
