// Router and wiring for The Family Ledger.
// Hash routes: #/ dashboard, #/transactions, #/budgets, #/goals, #/bills, #/reports.
// Every control on every page works: adding a transaction, filtering the list,
// topping up a savings goal and marking a bill paid all update the shared
// store (data.js) and re-render the page.

import { loadState, saveState } from "./data.js";
import {
  renderDashboard,
  renderTransactions,
  renderBudgets,
  renderGoals,
  renderBills,
  renderReports,
} from "./views.js";

const state = loadState();
const view = document.getElementById("view");
let transactionFilter = "All";

function route() {
  const hash = window.location.hash || "#/";
  const path = hash.replace(/^#\/?/, "").split("?")[0] || "dashboard";
  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.classList.toggle("active", link.dataset.nav === path);
  });
  switch (path) {
    case "transactions":
      view.innerHTML = renderTransactions(state, transactionFilter);
      wireTransactions();
      break;
    case "budgets":
      view.innerHTML = renderBudgets(state);
      break;
    case "goals":
      view.innerHTML = renderGoals(state);
      wireGoals();
      break;
    case "bills":
      view.innerHTML = renderBills(state);
      wireBills();
      break;
    case "reports":
      view.innerHTML = renderReports(state);
      break;
    case "dashboard":
    default:
      view.innerHTML = renderDashboard(state);
      break;
  }
  window.scrollTo(0, 0);
}

function wireTransactions() {
  const form = document.getElementById("add-form");
  const status = document.getElementById("add-status");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const description = String(data.get("description") || "").trim();
    const amount = Number(data.get("amount"));
    const date = String(data.get("date") || "2026-11-26");
    const category = String(data.get("category") || "Shopping");
    if (!description || !Number.isFinite(amount) || amount <= 0) {
      status.textContent = "Please give a description and an amount above $0.";
      return;
    }
    state.expenses.push({
      id: "user-" + Date.now().toString(36),
      date,
      description,
      category,
      amount: Math.round(amount * 100) / 100,
    });
    saveState(state);
    status.textContent = `Added “${description}” — ${category}, $${amount.toFixed(2)}.`;
    form.reset();
    document.getElementById("f-date").value = "2026-11-26";
    route();
  });

  const filter = document.getElementById("f-filter");
  filter.addEventListener("change", () => {
    transactionFilter = filter.value;
    route();
  });
}

function wireGoals() {
  view.querySelectorAll("[data-goal-add]").forEach((button) => {
    button.addEventListener("click", () => {
      const goalId = button.dataset.goalAdd;
      const input = view.querySelector(`[data-goal-input="${goalId}"]`);
      const note = view.querySelector(`[data-goal-status="${goalId}"]`);
      const amount = Number(input.value);
      if (!Number.isFinite(amount) || amount <= 0) {
        note.textContent = "Enter an amount above $0.";
        return;
      }
      const goal = state.goals.find((g) => g.id === goalId);
      if (!goal) return;
      goal.saved = Math.round((goal.saved + amount) * 100) / 100;
      state.savingsTransfers.push({
        id: "user-" + Date.now().toString(36),
        date: "2026-11-26",
        goal: goal.name,
        amount: Math.round(amount * 100) / 100,
      });
      saveState(state);
      route();
      const after = view.querySelector(`[data-goal-status="${goalId}"]`);
      if (after) after.textContent = `Added $${amount.toFixed(2)} to ${goal.name}.`;
    });
  });
}

function wireBills() {
  view.querySelectorAll("[data-bill-pay]").forEach((button) => {
    button.addEventListener("click", () => {
      const bill = state.bills.find((b) => b.id === button.dataset.billPay);
      if (!bill) return;
      bill.status = "paid";
      saveState(state);
      route();
    });
  });
  view.querySelectorAll("[data-bill-undo]").forEach((button) => {
    button.addEventListener("click", () => {
      const bill = state.bills.find((b) => b.id === button.dataset.billUndo);
      if (!bill) return;
      bill.status = "upcoming";
      saveState(state);
      route();
    });
  });
}

window.addEventListener("hashchange", route);
route();
