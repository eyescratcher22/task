/**
 * RoleSwitch.jsx
 * Simple dropdown to simulate role switching between Viewer and Admin.
 */

import React from 'react'
import { useAppContext } from '../../context/AppContext'
import './RoleSwitch.css'

export default function RoleSwitch() {
  const { state, dispatch } = useAppContext()

  const handleChange = (e) => {
    dispatch({ type: 'SET_ROLE', payload: e.target.value })
  }

  return (
    <div className="role-switch">
      <label className="role-switch__label" htmlFor="role-select">
        Role
      </label>
      <select
        id="role-select"
        className="role-switch__select"
        value={state.role}
        onChange={handleChange}
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  )
}
