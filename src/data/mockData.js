/**
 * mockData.js
 *
 * Static transaction data simulating 6 months of financial activity.
 * Written to feel like real spending — not perfectly distributed,
 * with occasional splurges and some quieter months.
 *
 * Categories are kept to a manageable set so the pie chart
 * stays readable without too many slivers.
 */

export const CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Bills & Utilities',
  'Entertainment',
  'Healthcare',
  'Education',
  'Salary',
  'Freelance',
  'Investment Return',
]

// Category color mapping — premium luxury palette
export const CATEGORY_COLORS = {
  'Food & Dining':     '#7B3F00',  // Rich chocolate/amber
  'Transportation':    '#4A5D23',  // Deep olive
  'Shopping':          '#8c2b2b',  // Deep ruby
  'Bills & Utilities': '#2B3A67',  // Midnight sapphire
  'Entertainment':     '#d4af37',  // Metallic gold
  'Healthcare':        '#416A59',  // Sea emerald
  'Education':         '#6B445A',  // Imperial amethyst
  'Salary':            '#2d5a27',  // Deep emerald (income)
  'Freelance':         '#1F3A3D',  // Dark cyan
  'Investment Return': '#B8860B',  // Dark goldenrod (income)
}

export const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investment Return']

// 6-month span: October 2025 — March 2026
export const transactions = [
  // ── MARCH 2026 ─────────────────────────────────────────────
  { id: 'txn_001', date: '2026-03-28', description: 'Monthly Salary', amount: 5200.00, type: 'income', category: 'Salary' },
  { id: 'txn_002', date: '2026-03-27', description: 'Zomato – Dinner', amount: 48.50, type: 'expense', category: 'Food & Dining' },
  { id: 'txn_003', date: '2026-03-25', description: 'Netflix Subscription', amount: 15.99, type: 'expense', category: 'Entertainment' },
  { id: 'txn_004', date: '2026-03-24', description: 'Metro Card Recharge', amount: 30.00, type: 'expense', category: 'Transportation' },
  { id: 'txn_005', date: '2026-03-22', description: 'Grocery Run – Nature\'s Basket', amount: 124.30, type: 'expense', category: 'Food & Dining' },
  { id: 'txn_006', date: '2026-03-21', description: 'Freelance – Logo Design', amount: 750.00, type: 'income', category: 'Freelance' },
  { id: 'txn_007', date: '2026-03-20', description: 'Electricity Bill', amount: 92.00, type: 'expense', category: 'Bills & Utilities' },
  { id: 'txn_008', date: '2026-03-18', description: 'Pharmacy – Vitamins', amount: 22.50, type: 'expense', category: 'Healthcare' },
  { id: 'txn_009', date: '2026-03-15', description: 'Udemy Course – System Design', amount: 14.99, type: 'expense', category: 'Education' },
  { id: 'txn_010', date: '2026-03-14', description: 'Ola Cab – Airport Drop', amount: 55.00, type: 'expense', category: 'Transportation' },
  { id: 'txn_011', date: '2026-03-12', description: 'Weekend Clothes Shopping', amount: 187.00, type: 'expense', category: 'Shopping' },
  { id: 'txn_012', date: '2026-03-10', description: 'Broadband Bill', amount: 45.00, type: 'expense', category: 'Bills & Utilities' },
  { id: 'txn_013', date: '2026-03-07', description: 'Coffee & Co-working', amount: 28.00, type: 'expense', category: 'Food & Dining' },
  { id: 'txn_014', date: '2026-03-05', description: 'Doctor Consultation', amount: 60.00, type: 'expense', category: 'Healthcare' },
  { id: 'txn_015', date: '2026-03-03', description: 'Mutual Fund Dividend', amount: 210.00, type: 'income', category: 'Investment Return' },

  // ── FEBRUARY 2026 ────────────────────────────────────────────
  { id: 'txn_016', date: '2026-02-28', description: 'Monthly Salary', amount: 5200.00, type: 'income', category: 'Salary' },
  { id: 'txn_017', date: '2026-02-26', description: 'Swiggy – Lunch x3', amount: 67.80, type: 'expense', category: 'Food & Dining' },
  { id: 'txn_018', date: '2026-02-23', description: 'Amazon – Desk Lamp', amount: 42.00, type: 'expense', category: 'Shopping' },
  { id: 'txn_019', date: '2026-02-21', description: 'Spotify Premium', amount: 12.99, type: 'expense', category: 'Entertainment' },
  { id: 'txn_020', date: '2026-02-19', description: 'Petrol – Full Tank', amount: 68.00, type: 'expense', category: 'Transportation' },
  { id: 'txn_021', date: '2026-02-17', description: 'Freelance – Website Copy', amount: 400.00, type: 'income', category: 'Freelance' },
  { id: 'txn_022', date: '2026-02-15', description: 'Grocery – BigBasket', amount: 99.50, type: 'expense', category: 'Food & Dining' },
  { id: 'txn_023', date: '2026-02-13', description: 'Mobile Bill – Airtel', amount: 22.00, type: 'expense', category: 'Bills & Utilities' },
  { id: 'txn_024', date: '2026-02-11', description: 'Cinema Tickets (x2)', amount: 38.00, type: 'expense', category: 'Entertainment' },
  { id: 'txn_025', date: '2026-02-08', description: 'Electricity Bill', amount: 88.00, type: 'expense', category: 'Bills & Utilities' },
  { id: 'txn_026', date: '2026-02-06', description: 'Gym Membership', amount: 35.00, type: 'expense', category: 'Healthcare' },
  { id: 'txn_027', date: '2026-02-04', description: 'Book – Deep Work', amount: 18.00, type: 'expense', category: 'Education' },
  { id: 'txn_028', date: '2026-02-02', description: 'Rapido Bike Rides (weekly)', amount: 24.00, type: 'expense', category: 'Transportation' },

  // ── JANUARY 2026 ────────────────────────────────────────────
  { id: 'txn_029', date: '2026-01-31', description: 'Monthly Salary', amount: 5200.00, type: 'income', category: 'Salary' },
  { id: 'txn_030', date: '2026-01-29', description: 'New Year Shopping Haul', amount: 342.00, type: 'expense', category: 'Shopping' },
  { id: 'txn_031', date: '2026-01-27', description: 'Restaurant – Family Dinner', amount: 148.00, type: 'expense', category: 'Food & Dining' },
  { id: 'txn_032', date: '2026-01-25', description: 'Broadband + OTT Bundle', amount: 60.00, type: 'expense', category: 'Bills & Utilities' },
  { id: 'txn_033', date: '2026-01-22', description: 'Afternoon Coffees (x5)', amount: 31.50, type: 'expense', category: 'Food & Dining' },
  { id: 'txn_034', date: '2026-01-20', description: 'Freelance – Data Analysis', amount: 950.00, type: 'income', category: 'Freelance' },
  { id: 'txn_035', date: '2026-01-18', description: 'Train Tickets – Bangalore', amount: 85.00, type: 'expense', category: 'Transportation' },
  { id: 'txn_036', date: '2026-01-16', description: 'Electricity Bill', amount: 95.00, type: 'expense', category: 'Bills & Utilities' },
  { id: 'txn_037', date: '2026-01-14', description: 'Dental Checkup', amount: 75.00, type: 'expense', category: 'Healthcare' },
  { id: 'txn_038', date: '2026-01-12', description: 'Mutual Fund Dividend', amount: 195.00, type: 'income', category: 'Investment Return' },
  { id: 'txn_039', date: '2026-01-10', description: 'Coursera Monthly Plan', amount: 29.99, type: 'expense', category: 'Education' },
  { id: 'txn_040', date: '2026-01-07', description: 'Grocery – Local Market', amount: 78.00, type: 'expense', category: 'Food & Dining' },
  { id: 'txn_041', date: '2026-01-03', description: 'Amazon – Keyboard', amount: 89.00, type: 'expense', category: 'Shopping' },

  // ── DECEMBER 2025 ────────────────────────────────────────────
  { id: 'txn_042', date: '2025-12-31', description: 'Monthly Salary', amount: 5200.00, type: 'income', category: 'Salary' },
  { id: 'txn_043', date: '2025-12-28', description: 'Christmas Gifts Shopping', amount: 420.00, type: 'expense', category: 'Shopping' },
  { id: 'txn_044', date: '2025-12-26', description: 'Holiday Dining Out', amount: 210.00, type: 'expense', category: 'Food & Dining' },
  { id: 'txn_045', date: '2025-12-24', description: 'Cab – Late Night Rides', amount: 48.00, type: 'expense', category: 'Transportation' },
  { id: 'txn_046', date: '2025-12-22', description: 'Freelance – SEO Audit', amount: 600.00, type: 'income', category: 'Freelance' },
  { id: 'txn_047', date: '2025-12-20', description: 'Gas + Electricity (Combo)', amount: 130.00, type: 'expense', category: 'Bills & Utilities' },
  { id: 'txn_048', date: '2025-12-18', description: 'Concert Tickets', amount: 95.00, type: 'expense', category: 'Entertainment' },
  { id: 'txn_049', date: '2025-12-15', description: 'Grocery – BigBasket Bulk', amount: 165.00, type: 'expense', category: 'Food & Dining' },
  { id: 'txn_050', date: '2025-12-12', description: 'Year-End Medical Checkup', amount: 120.00, type: 'expense', category: 'Healthcare' },
  { id: 'txn_051', date: '2025-12-10', description: 'Amazon Prime Annual', amount: 25.00, type: 'expense', category: 'Entertainment' },
  { id: 'txn_052', date: '2025-12-05', description: 'Tech Book Bundle', amount: 55.00, type: 'expense', category: 'Education' },
  { id: 'txn_053', date: '2025-12-02', description: 'Mutual Fund Dividend', amount: 180.00, type: 'income', category: 'Investment Return' },

  // ── NOVEMBER 2025 ────────────────────────────────────────────
  { id: 'txn_054', date: '2025-11-30', description: 'Monthly Salary', amount: 5200.00, type: 'income', category: 'Salary' },
  { id: 'txn_055', date: '2025-11-28', description: 'Black Friday – Jeans & Tees', amount: 195.00, type: 'expense', category: 'Shopping' },
  { id: 'txn_056', date: '2025-11-25', description: 'Weekly Grocery', amount: 88.00, type: 'expense', category: 'Food & Dining' },
  { id: 'txn_057', date: '2025-11-22', description: 'Metro Monthly Pass', amount: 40.00, type: 'expense', category: 'Transportation' },
  { id: 'txn_058', date: '2025-11-20', description: 'Freelance – UI Screens', amount: 850.00, type: 'income', category: 'Freelance' },
  { id: 'txn_059', date: '2025-11-18', description: 'Electricity Bill', amount: 82.00, type: 'expense', category: 'Bills & Utilities' },
  { id: 'txn_060', date: '2025-11-16', description: 'ZEE5 Subscription', amount: 8.99, type: 'expense', category: 'Entertainment' },
  { id: 'txn_061', date: '2025-11-13', description: 'Breakfast Cafe (x8)', amount: 54.00, type: 'expense', category: 'Food & Dining' },
  { id: 'txn_062', date: '2025-11-10', description: 'Physiotherapy Session', amount: 45.00, type: 'expense', category: 'Healthcare' },
  { id: 'txn_063', date: '2025-11-07', description: 'Online Workshop – UX', amount: 49.00, type: 'expense', category: 'Education' },
  { id: 'txn_064', date: '2025-11-04', description: 'Petrol', amount: 62.00, type: 'expense', category: 'Transportation' },
  { id: 'txn_065', date: '2025-11-02', description: 'Broadband Bill', amount: 45.00, type: 'expense', category: 'Bills & Utilities' },

  // ── OCTOBER 2025 ────────────────────────────────────────────
  { id: 'txn_066', date: '2025-10-31', description: 'Monthly Salary', amount: 5200.00, type: 'income', category: 'Salary' },
  { id: 'txn_067', date: '2025-10-29', description: 'Diwali Shopping', amount: 310.00, type: 'expense', category: 'Shopping' },
  { id: 'txn_068', date: '2025-10-26', description: 'Festive Dining', amount: 95.00, type: 'expense', category: 'Food & Dining' },
  { id: 'txn_069', date: '2025-10-24', description: 'Cab Fares – Festive Week', amount: 72.00, type: 'expense', category: 'Transportation' },
  { id: 'txn_070', date: '2025-10-22', description: 'Freelance – Dashboard', amount: 1100.00, type: 'income', category: 'Freelance' },
  { id: 'txn_071', date: '2025-10-20', description: 'Electricity + Water Bill', amount: 115.00, type: 'expense', category: 'Bills & Utilities' },
  { id: 'txn_072', date: '2025-10-18', description: 'Grocery – Weekly x2', amount: 134.00, type: 'expense', category: 'Food & Dining' },
  { id: 'txn_073', date: '2025-10-15', description: 'Mutual Fund Dividend', amount: 165.00, type: 'income', category: 'Investment Return' },
  { id: 'txn_074', date: '2025-10-13', description: 'Eye Test + Glasses', amount: 140.00, type: 'expense', category: 'Healthcare' },
  { id: 'txn_075', date: '2025-10-10', description: 'LinkedIn Learning Plan', amount: 34.99, type: 'expense', category: 'Education' },
  { id: 'txn_076', date: '2025-10-08', description: 'Amazon – Headphones', amount: 78.00, type: 'expense', category: 'Shopping' },
  { id: 'txn_077', date: '2025-10-05', description: 'Weekend Movie + Snacks', amount: 32.00, type: 'expense', category: 'Entertainment' },
  { id: 'txn_078', date: '2025-10-02', description: 'Ola – Office Commutes', amount: 38.00, type: 'expense', category: 'Transportation' },
]
