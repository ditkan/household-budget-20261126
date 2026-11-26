// The Hartono family's budget data for November 2026.
// One source of truth: every page reads from this store, so the totals on the
// dashboard, the budget bars, the goals and the reports always agree.
// Amounts are in US dollars. The family is fictional; the figures are the
// month's real plan for this household.

export const FAMILY_NAME = "The Hartono Family";
export const MONTH_LABEL = "November 2026";
export const STORAGE_KEY = "family-ledger-v1";

export const CATEGORIES = [
  "Housing",
  "Groceries",
  "Transport",
  "Utilities",
  "Dining",
  "Entertainment",
  "Health",
  "Education",
  "Shopping",
  "Savings",
];

export const CATEGORY_COLORS = {
  Housing: "#6c5ce7",
  Groceries: "#1f7a4d",
  Transport: "#2563a8",
  Utilities: "#c98a1b",
  Dining: "#c65a3a",
  Entertainment: "#9b59b6",
  Health: "#0f766e",
  Education: "#3b5bdb",
  Shopping: "#d6336c",
  Savings: "#b58900",
};

function seedState() {
  return {
    income: [
      { id: "inc-1", date: "2026-11-01", description: "Salary — Daniel Hartono", amount: 4800, source: "Payroll" },
      { id: "inc-2", date: "2026-11-12", description: "Freelance design — Maya Hartono", amount: 1350, source: "Freelance" },
    ],
    expenses: [
      { id: "e01", date: "2026-11-01", description: "Monthly rent", category: "Housing", amount: 1200.0 },
      { id: "e02", date: "2026-11-01", description: "Bus pass — November", category: "Transport", amount: 45.0 },
      { id: "e03", date: "2026-11-02", description: "Fuel — Shell station", category: "Transport", amount: 52.0 },
      { id: "e04", date: "2026-11-03", description: "Weekly shop — GreenMart", category: "Groceries", amount: 86.4 },
      { id: "e05", date: "2026-11-04", description: "Streaming subscription", category: "Entertainment", amount: 15.0 },
      { id: "e06", date: "2026-11-05", description: "Electricity bill", category: "Utilities", amount: 86.2 },
      { id: "e07", date: "2026-11-06", description: "Family dinner — Warung Sederhana", category: "Dining", amount: 42.15 },
      { id: "e08", date: "2026-11-07", description: "Weekly shop — GreenMart", category: "Groceries", amount: 74.25 },
      { id: "e09", date: "2026-11-08", description: "Water bill", category: "Utilities", amount: 34.55 },
      { id: "e10", date: "2026-11-08", description: "Cinema — family movie night", category: "Entertainment", amount: 28.0 },
      { id: "e11", date: "2026-11-09", description: "Fuel — Shell station", category: "Transport", amount: 48.75 },
      { id: "e12", date: "2026-11-09", description: "School books — Rani", category: "Education", amount: 64.0 },
      { id: "e13", date: "2026-11-10", description: "Internet — home broadband", category: "Utilities", amount: 68.0 },
      { id: "e14", date: "2026-11-11", description: "Weekly shop — GreenMart", category: "Groceries", amount: 92.1 },
      { id: "e15", date: "2026-11-12", description: "Pharmacy — vitamins & cold medicine", category: "Health", amount: 36.4 },
      { id: "e16", date: "2026-11-13", description: "Lunch out — Maya & Daniel", category: "Dining", amount: 38.6 },
      { id: "e17", date: "2026-11-14", description: "Board games for family night", category: "Entertainment", amount: 53.0 },
      { id: "e18", date: "2026-11-15", description: "Weekly shop — GreenMart", category: "Groceries", amount: 68.45 },
      { id: "e19", date: "2026-11-15", description: "Online course — Maya", category: "Education", amount: 146.0 },
      { id: "e20", date: "2026-11-16", description: "Fuel — Shell station", category: "Transport", amount: 55.25 },
      { id: "e21", date: "2026-11-16", description: "Winter jackets — kids", category: "Shopping", amount: 112.9 },
      { id: "e22", date: "2026-11-17", description: "Dinner — Pizza night", category: "Dining", amount: 51.2 },
      { id: "e23", date: "2026-11-18", description: "Dentist check-up — Rani", category: "Health", amount: 106.0 },
      { id: "e24", date: "2026-11-19", description: "Weekly shop — GreenMart", category: "Groceries", amount: 81.3 },
      { id: "e25", date: "2026-11-20", description: "Parking — city centre", category: "Transport", amount: 28.5 },
      { id: "e26", date: "2026-11-21", description: "Household supplies — towels & bulbs", category: "Shopping", amount: 76.0 },
      { id: "e27", date: "2026-11-22", description: "Sunday lunch — grandparents", category: "Dining", amount: 32.35 },
      { id: "e28", date: "2026-11-23", description: "Weekly shop — GreenMart", category: "Groceries", amount: 83.7 },
      { id: "e29", date: "2026-11-24", description: "Ride-hailing — airport run", category: "Transport", amount: 45.0 },
      { id: "e30", date: "2026-11-25", description: "Mobile top-up — Daniel", category: "Utilities", amount: 10.0 },
    ],
    savingsTransfers: [
      { id: "s1", date: "2026-11-02", goal: "Emergency Fund", amount: 500 },
      { id: "s2", date: "2026-11-16", goal: "Family Holiday", amount: 300 },
    ],
    budgets: [
      { category: "Housing", limit: 1450 },
      { category: "Groceries", limit: 620 },
      { category: "Transport", limit: 320 },
      { category: "Utilities", limit: 240 },
      { category: "Dining", limit: 200 },
      { category: "Entertainment", limit: 150 },
      { category: "Health", limit: 180 },
      { category: "Education", limit: 260 },
      { category: "Shopping", limit: 250 },
    ],
    goals: [
      { id: "g1", name: "Emergency Fund", target: 6000, saved: 4250, note: "Six months of essentials, for the unexpected." },
      { id: "g2", name: "Family Holiday", target: 2400, saved: 1180, note: "A week by the sea next summer — flights and a small cottage." },
      { id: "g3", name: "New Laptop", target: 900, saved: 640, note: "Maya's design laptop is five years old and slowing down." },
      { id: "g4", name: "Kids' Education", target: 5000, saved: 1950, note: "Rani and Bimo's school fund, topped up every month." },
    ],
    bills: [
      { id: "b1", name: "Rent", amount: 1200, due: "2026-11-01", status: "paid" },
      { id: "b2", name: "Streaming subscription", amount: 15, due: "2026-11-04", status: "paid" },
      { id: "b3", name: "Electricity", amount: 86.2, due: "2026-11-05", status: "paid" },
      { id: "b4", name: "Water", amount: 34.55, due: "2026-11-08", status: "paid" },
      { id: "b5", name: "Internet — home broadband", amount: 68, due: "2026-11-10", status: "paid" },
      { id: "b6", name: "Mobile top-up — Daniel", amount: 10, due: "2026-11-25", status: "paid" },
      { id: "b7", name: "Rent", amount: 1200, due: "2026-12-01", status: "upcoming" },
      { id: "b8", name: "Internet — home broadband", amount: 68, due: "2026-12-10", status: "upcoming" },
      { id: "b9", name: "Electricity", amount: 86.2, due: "2026-12-05", status: "upcoming" },
    ],
    monthly: [
      { month: "Jun 2026", income: 6100, spent: 2540 },
      { month: "Jul 2026", income: 6150, spent: 2610 },
      { month: "Aug 2026", income: 6150, spent: 2720 },
      { month: "Sep 2026", income: 6050, spent: 2890 },
      { month: "Oct 2026", income: 6050, spent: 2845.3 },
      { month: "Nov 2026", income: 6150, spent: 2961.05 },
    ],
  };
}

// Load the stored state, or the seed on a first visit. The browser's own
// storage keeps added transactions, bill payments and goal top-ups.
export function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.expenses) && Array.isArray(parsed.budgets)) return parsed;
    }
  } catch {
    // Storage unavailable or corrupt: fall back to the seed data.
  }
  return seedState();
}

export function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable: the page still works for this visit.
  }
}

export function totalIncome(state) {
  return state.income.reduce((sum, row) => sum + row.amount, 0);
}

export function totalSpent(state) {
  return state.expenses.reduce((sum, row) => sum + row.amount, 0);
}

export function totalSaved(state) {
  return state.savingsTransfers.reduce((sum, row) => sum + row.amount, 0);
}

export function spentByCategory(state) {
  const totals = {};
  for (const row of state.expenses) {
    totals[row.category] = (totals[row.category] || 0) + row.amount;
  }
  return totals;
}

export function formatMoney(amount) {
  return "$" + amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function formatDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${names[month - 1]} ${day}, ${year}`;
}

export function categoryClass(category) {
  return "chip cat-" + category.toLowerCase();
}
