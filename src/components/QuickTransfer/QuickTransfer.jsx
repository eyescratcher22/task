import React, { useState } from 'react'
import './QuickTransfer.css'

export default function QuickTransfer() {
  const [amount, setAmount] = useState('')
  const [recipient, setRecipient] = useState('')

  const handleTransfer = (e) => {
    e.preventDefault()
    if (!amount || !recipient) return
    alert(`Transferred $${amount} to ${recipient}`)
    setAmount('')
    setRecipient('')
  }

  const recentContacts = [
    { id: 1, name: 'Alice', initial: 'A' },
    { id: 2, name: 'Bob', initial: 'B' },
    { id: 3, name: 'Charlie', initial: 'C' },
  ]

  return (
    <section className="quick-transfer">
      <h2 className="quick-transfer__title">Quick Transfer</h2>
      
      <div className="quick-transfer__contacts">
        {recentContacts.map(contact => (
          <button 
            key={contact.id} 
            className={`quick-transfer__contact ${recipient === contact.name ? 'quick-transfer__contact--active' : ''}`}
            onClick={() => setRecipient(contact.name)}
          >
            <div className="quick-transfer__avatar">{contact.initial}</div>
            <span className="quick-transfer__name">{contact.name}</span>
          </button>
        ))}
      </div>

      <form className="quick-transfer__form" onSubmit={handleTransfer}>
        <div className="quick-transfer__input-group">
          <span className="quick-transfer__currency">$</span>
          <input 
            type="number" 
            className="quick-transfer__input"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            step="0.01"
            min="0"
          />
        </div>
        <button type="submit" className="quick-transfer__submit" disabled={!amount || !recipient}>
          Send
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </form>
    </section>
  )
}
