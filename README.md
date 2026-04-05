# FinTrack — Personal Finance Dashboard

A clean, interactive finance dashboard built as part of a frontend developer intern assignment. It lets users track income, expenses, and spending patterns — with role-based UI, dark mode, and local storage persistence.

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | React 18 + Vite | Fast DX, modern tooling, industry standard |
| Styling | Vanilla CSS (custom properties) | Full control, no abstraction overhead |
| Charts | Recharts | React-native, lightweight, composable |
| State | Context + useReducer | Right-sized — not too simple, not Redux-heavy |
| Persistence | localStorage | Zero dependency, works offline |

---

## Features

### Core
- **Dashboard overview** — Total balance, income, and expense summary cards with month-over-month trend badges
- **Balance trend chart** — Area chart showing income vs expenses across 6 months (Oct 2025 – Mar 2026)
- **Spending breakdown** — Interactive donut chart with per-category breakdown and a custom legend
- **Transaction list** — 78 realistic mock transactions across 10 categories
- **Filters + search** — Filter by type (income/expense), category, free-text search, and multiple sort options
- **Insights page** — Six data-derived insights: top category, monthly comparison, avg daily spend, largest transaction, savings rate, income/expense ratio

### Role-Based UI
Switch between **Viewer** and **Admin** using the dropdown in the header.

| Feature | Viewer | Admin |
|---|---|---|
| View all data | ✅ | ✅ |
| Filter / search | ✅ | ✅ |
| Add transaction | ❌ | ✅ |
| Edit transaction | ❌ | ✅ |
| Delete transaction | ❌ | ✅ |
| Export CSV | ❌ | ✅ |

### Optional Enhancements (all implemented)
- **Dark mode** — System-quality dark theme via CSS custom properties, persisted
- **Local storage** — Transactions, theme, and role survive page refresh
- **CSV export** — Exports currently filtered transactions (Admin only)
- **Animations** — Modal entry animation, hover lift, smooth transitions throughout
- **Responsive** — Works at desktop (1024px+), tablet (768–1024px), and mobile (<768px) with a bottom nav bar

---

## Project Structure

```
src/
├── main.jsx                          # React entry point
├── App.jsx                           # Root component + tab routing
├── App.css                           # Global layout (sidebar + main grid)
│
├── context/
│   └── AppContext.jsx                # Context + useReducer state management
│
├── data/
│   └── mockData.js                   # 78 realistic transactions, category colours
│
├── utils/
│   ├── formatters.js                 # Currency, date formatting, CSV export
│   └── calculations.js              # Pure financial calculations
│
├── styles/
│   └── variables.css                 # All CSS design tokens (colours, spacing, etc.)
│
└── components/
    ├── Header/                       # Sticky top bar
    ├── Sidebar/                      # Desktop sidebar + mobile bottom nav
    ├── RoleSwitch/                   # Viewer/Admin toggle
    ├── ThemeToggle/                  # Light/dark mode button
    ├── SummaryCards/                 # Balance, income, expense cards
    ├── BalanceTrend/                 # Recharts area chart
    ├── SpendingBreakdown/            # Recharts donut chart
    ├── TransactionList/              # Full transaction list with filters
    │   ├── TransactionFilters.jsx
    │   └── TransactionRow.jsx
    ├── TransactionForm/              # Add/edit modal (Admin only)
    ├── Insights/                     # Six insight cards
    └── EmptyState/                   # Graceful no-data fallback
```

---

## Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

No environment variables or backend required. Everything runs locally with mock data.

---

## Design Decisions

### Why vanilla CSS over Tailwind?
Tailwind is a great tool, but it obscures the actual CSS knowledge. Using custom properties directly shows you can design a coherent system — consistent spacing scale, semantic colour tokens, proper dark mode — without a framework doing it for you.

### Why Context + useReducer over Redux?
Redux adds boilerplate (actions, reducers in separate files, middleware setup) that doesn't pay off at this scale. `useReducer` gives the same predictable state update pattern with far less ceremony. If this app grew significantly, migrating to Zustand or Redux Toolkit would be straightforward.

### Why no routing library?
With three views and no need for deep linking or browser history management, tab-based state switching in context is simpler and has zero overhead. Adding React Router would be trivial if needed.

### Why Recharts?
It's built for React (compositional API, SVG-based), has a small bundle size, and gives full control over custom tooltips and styling without fighting a black-box chart engine.

---

## State Management

All application state lives in `AppContext.jsx`:

```
state = {
  transactions: [],       // All transaction records
  role: "viewer",         // "viewer" | "admin"
  theme: "light",         // "light" | "dark"
  activeTab: "dashboard", // current page
  filters: { ... },       // search, type, category, sort
  editingTransaction: null,
  showTransactionForm: false,
}
```

Actions are dispatched via `useReducer` — every state change goes through the reducer, making the data flow unidirectional and easy to trace.

---

## Responsiveness

| Breakpoint | Layout |
|---|---|
| > 1024px | Sidebar (220px) + 3-column summary cards + 2-column charts |
| 768–1024px | Same sidebar + 2-column summary cards |
| < 768px | Bottom navigation bar + single-column stacked layout |

---

## Data

Mock data covers **78 transactions** from October 2025 to March 2026 across:
- 3 income sources: Salary (₹5,200/month), Freelance (variable), Investment Returns
- 7 expense categories: Food & Dining, Transportation, Shopping, Bills & Utilities, Entertainment, Healthcare, Education

The data is intentionally non-uniform — some months have bigger splurges, income varies — so the charts look real rather than perfectly patterned.
