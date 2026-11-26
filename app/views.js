// One renderer per page. Each returns the HTML for its route; main.js wires
// up the controls afterwards. All figures come from the shared store in data.js.

import {
  FAMILY_NAME,
  MONTH_LABEL,
  CATEGORIES,
  CATEGORY_COLORS,
  totalIncome,
  totalSpent,
  totalSaved,
  spentByCategory,
  formatMoney,
  formatDate,
  categoryClass,
} from "./data.js";
import { barChart, donutChart } from "./charts.js";

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function pageHead(title, lede) {
  return `<div class="page-head"><h1>${title}</h1><p class="lede">${lede}</p></div>`;
}

export function renderDashboard(state) {
  const income = totalIncome(state);
  const spent = totalSpent(state);
  const saved = totalSaved(state);
  const remaining = income - spent - saved;
  const byCategory = spentByCategory(state);
  const budgetTotal = state.budgets.reduce((sum, b) => sum + b.limit, 0);
  const budgetPct = Math.round((spent / budgetTotal) * 100);

  const categoryItems = state.budgets
    .map((b) => ({
      label: b.category,
      value: byCategory[b.category] || 0,
      display: formatMoney(byCategory[b.category] || 0),
      color: CATEGORY_COLORS[b.category],
    }))
    .sort((a, b) => b.value - a.value);

  const topThree = categoryItems
    .slice(0, 3)
    .map((item) => `<li><span>${item.label}</span><span class="num">${item.display}</span></li>`)
    .join("");

  const upcomingBills = state.bills
    .filter((bill) => bill.status !== "paid")
    .sort((a, b) => a.due.localeCompare(b.due))
    .slice(0, 3)
    .map(
      (bill) =>
        `<li><span>${escapeHtml(bill.name)} — due ${formatDate(bill.due)}</span><span class="num">${formatMoney(bill.amount)}</span></li>`,
    )
    .join("");

  return `
  ${pageHead(
    `${FAMILY_NAME} — ${MONTH_LABEL}`,
    "Your month at a glance: what came in, what went out, what was set aside, and what is left to spend.",
  )}
  <div class="grid grid-3">
    <section class="card" aria-label="Income">
      <div class="stat-label">Income</div>
      <div class="stat-value income">${formatMoney(income)}</div>
      <div class="stat-note">Salary + freelance, November</div>
    </section>
    <section class="card" aria-label="Spent">
      <div class="stat-label">Spent</div>
      <div class="stat-value spent">${formatMoney(spent)}</div>
      <div class="stat-note">${budgetPct}% of the ${formatMoney(budgetTotal)} budget</div>
    </section>
    <section class="card" aria-label="Left to spend">
      <div class="stat-label">Left to spend</div>
      <div class="stat-value saved">${formatMoney(remaining)}</div>
      <div class="stat-note">After spending and ${formatMoney(saved)} saved</div>
    </section>
  </div>
  <div class="grid grid-2" style="margin-top:16px">
    <section class="card">
      <h2>Spending by category</h2>
      ${barChart(categoryItems, { ariaLabel: "Bar chart of spending by category for November 2026" })}
      <p class="small">Housing is the biggest cost, as usual. Groceries and transport follow.</p>
    </section>
    <section class="card">
      <h2>Where the money went</h2>
      ${donutChart(categoryItems, {
        centerTop: formatMoney(spent),
        centerBottom: "spent in November",
        ariaLabel: "Donut chart of spending share by category",
      })}
      <ul class="clean-list">
        <li><strong>Biggest categories</strong><span></span></li>
        ${topThree}
      </ul>
    </section>
  </div>
  <div class="grid grid-2" style="margin-top:16px">
    <section class="card">
      <h2>Coming up</h2>
      <p class="muted">Bills still to pay before the month ends.</p>
      <ul class="clean-list">${upcomingBills || "<li><span>Nothing due — all bills are paid.</span><span></span></li>"}</ul>
      <p style="margin-top:12px"><a class="btn btn-ghost btn-small" href="#/bills">See all bills</a></p>
    </section>
    <section class="card">
      <h2>Savings this month</h2>
      <p class="muted">Set aside in November: <strong>${formatMoney(saved)}</strong> across two goals.</p>
      <ul class="clean-list">
        ${state.savingsTransfers
          .map(
            (row) =>
              `<li><span>${escapeHtml(row.goal)} — ${formatDate(row.date)}</span><span class="num">${formatMoney(row.amount)}</span></li>`,
          )
          .join("")}
      </ul>
      <p style="margin-top:12px"><a class="btn btn-ghost btn-small" href="#/goals">See savings goals</a></p>
    </section>
  </div>
  <div class="tip" style="margin-top:16px"><strong>Tip of the month:</strong> groceries are running ${formatMoney(
    620 - (byCategory["Groceries"] || 0),
  )} under budget with a week to go — that covers the holiday food shop without touching savings.</div>`;
}

export function renderTransactions(state, filter) {
  const active = filter || "All";
  const rows = [...state.expenses]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((row) => active === "All" || row.category === active);
  const shownTotal = rows.reduce((sum, row) => sum + row.amount, 0);

  const options = ["All", ...CATEGORIES.filter((c) => c !== "Savings")]
    .map((c) => `<option value="${c}"${c === active ? " selected" : ""}>${c === "All" ? "All categories" : c}</option>`)
    .join("");

  const tableRows = rows
    .map(
      (row) => `<tr>
        <td>${formatDate(row.date)}</td>
        <td>${escapeHtml(row.description)}</td>
        <td><span class="${categoryClass(row.category)}">${row.category}</span></td>
        <td class="num"><span class="neg">−${formatMoney(row.amount)}</span></td>
      </tr>`,
    )
    .join("");

  return `
  ${pageHead(
    "Transactions",
    "Every dollar out of the household account in November 2026. Add a new one and it joins the list — and the dashboard totals — right away.",
  )}
  <div class="grid grid-2">
    <section class="card">
      <h2>Add a transaction</h2>
      <form id="add-form">
        <div class="field">
          <label for="f-desc">What was it?</label>
          <input id="f-desc" name="description" type="text" required maxlength="80" placeholder="e.g. Weekly shop — GreenMart">
        </div>
        <div class="form-row">
          <div class="field">
            <label for="f-amount">Amount ($)</label>
            <input id="f-amount" name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00">
          </div>
          <div class="field">
            <label for="f-date">Date</label>
            <input id="f-date" name="date" type="date" value="2026-11-26" min="2026-11-01" max="2026-11-30" required>
          </div>
        </div>
        <div class="field">
          <label for="f-category">Category</label>
          <select id="f-category" name="category">
            ${CATEGORIES.filter((c) => c !== "Savings")
              .map((c) => `<option value="${c}">${c}</option>`)
              .join("")}
          </select>
        </div>
        <button type="submit">Add transaction</button>
        <p class="small" id="add-status" role="status"></p>
      </form>
    </section>
    <section class="card">
      <h2>Income in November</h2>
      <ul class="clean-list">
        ${state.income
          .map(
            (row) =>
              `<li><span>${escapeHtml(row.description)} — ${formatDate(row.date)}</span><span class="num"><span class="pos">+${formatMoney(row.amount)}</span></span></li>`,
          )
          .join("")}
      </ul>
      <p class="muted" style="margin-top:10px">Total income: <strong>${formatMoney(totalIncome(state))}</strong></p>
      <p class="muted">Total spending so far: <strong>${formatMoney(totalSpent(state))}</strong> across ${state.expenses.length} transactions.</p>
    </section>
  </div>
  <section class="card" style="margin-top:16px">
    <h2>Spending</h2>
    <div class="filter-row">
      <label for="f-filter" style="margin:0">Show</label>
      <select id="f-filter">${options}</select>
      <span class="count muted">${rows.length} transaction${rows.length === 1 ? "" : "s"} · ${formatMoney(shownTotal)}</span>
    </div>
    <div class="table-scroll">
      <table>
        <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th></tr></thead>
        <tbody>${tableRows || `<tr><td colspan="4">No transactions in this category yet.</td></tr>`}</tbody>
      </table>
    </div>
  </section>`;
}

export function renderBudgets(state) {
  const byCategory = spentByCategory(state);
  const totalLimit = state.budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpentNow = state.budgets.reduce((sum, b) => sum + (byCategory[b.category] || 0), 0);

  const items = state.budgets
    .map((b) => {
      const spent = byCategory[b.category] || 0;
      const pct = Math.round((spent / b.limit) * 100);
      const left = b.limit - spent;
      const cls = pct >= 100 ? "over" : pct >= 85 ? "warn" : "";
      const pctCls = pct >= 100 ? "over" : pct >= 85 ? "warn" : "";
      return `<div class="budget-item">
        <div class="budget-head">
          <h3>${b.category}</h3>
          <span class="pct ${pctCls}">${pct}%</span>
        </div>
        <div class="bar-row"><span>Spent <strong>${formatMoney(spent)}</strong> of ${formatMoney(b.limit)}</span><span>${left >= 0 ? formatMoney(left) + " left" : formatMoney(-left) + " over"}</span></div>
        <div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${b.category} budget used"><span class="${cls}" style="width:${Math.min(pct, 100)}%"></span></div>
      </div>`;
    })
    .join("");

  return `
  ${pageHead(
    "Budgets",
    "One monthly limit per category, set at the start of November. The bars fill as spending lands — nothing here is a guess, every bar is built from the transactions list.",
  )}
  <section class="card">
    <h2>November budgets — ${formatMoney(totalSpentNow)} of ${formatMoney(totalLimit)}</h2>
    <p class="muted">Overall ${Math.round((totalSpentNow / totalLimit) * 100)}% of the month's budget used, with five days left in the month.</p>
    ${items}
  </section>
  <div class="tip" style="margin-top:16px"><strong>On track:</strong> every category is inside its limit. Transport is closest to its cap at ${Math.round(
    ((byCategory["Transport"] || 0) / 320) * 100,
  )}%, so the family is sharing the car this week instead of booking rides.</div>`;
}

export function renderGoals(state) {
  const totalTarget = state.goals.reduce((sum, g) => sum + g.target, 0);
  const totalSavedNow = state.goals.reduce((sum, g) => sum + g.saved, 0);

  const items = state.goals
    .map((goal) => {
      const pct = Math.round((goal.saved / goal.target) * 100);
      return `<div class="goal-item">
        <div class="budget-head">
          <h3>${escapeHtml(goal.name)}</h3>
          <span class="pct">${pct}%</span>
        </div>
        <p class="muted">${escapeHtml(goal.note)}</p>
        <div class="bar-row"><span>Saved <strong>${formatMoney(goal.saved)}</strong> of ${formatMoney(goal.target)}</span><span>${formatMoney(goal.target - goal.saved)} to go</span></div>
        <div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(goal.name)} progress"><span style="width:${Math.min(pct, 100)}%"></span></div>
        <div class="goal-add">
          <label class="small" for="goal-${goal.id}" style="align-self:center;margin:0">Add $</label>
          <input id="goal-${goal.id}" type="number" min="1" step="1" placeholder="50" data-goal-input="${goal.id}">
          <button type="button" class="btn-ghost btn-small" data-goal-add="${goal.id}">Add to goal</button>
          <span class="small" data-goal-status="${goal.id}" role="status"></span>
        </div>
      </div>`;
    })
    .join("");

  return `
  ${pageHead(
    "Savings Goals",
    "Four things the family is saving for. Add money to a goal and its bar moves — the totals below stay in step with the dashboard.",
  )}
  <section class="card">
    <h2>All goals — ${formatMoney(totalSavedNow)} of ${formatMoney(totalTarget)} saved</h2>
    ${items}
  </section>`;
}

export function renderBills(state) {
  const sorted = [...state.bills].sort((a, b) => a.due.localeCompare(b.due));
  const paid = state.bills.filter((b) => b.status === "paid");
  const unpaid = state.bills.filter((b) => b.status !== "paid");
  const unpaidTotal = unpaid.reduce((sum, b) => sum + b.amount, 0);

  const rows = sorted
    .map((bill) => {
      const badge =
        bill.status === "paid"
          ? `<span class="chip badge-paid">Paid</span>`
          : bill.due <= "2026-11-30"
            ? `<span class="chip badge-due">Due soon</span>`
            : `<span class="chip badge-soon">Upcoming</span>`;
      const action =
        bill.status === "paid"
          ? `<button type="button" class="btn-ghost btn-small" data-bill-undo="${bill.id}">Mark unpaid</button>`
          : `<button type="button" class="btn-small" data-bill-pay="${bill.id}">Mark as paid</button>`;
      return `<div class="bill-row">
        <span class="bill-name">${escapeHtml(bill.name)}</span>
        <span class="bill-amount">${formatMoney(bill.amount)}</span>
        <span class="bill-due">due ${formatDate(bill.due)}</span>
        <span class="spacer"></span>
        ${badge}
        ${action}
      </div>`;
    })
    .join("");

  return `
  ${pageHead(
    "Bills",
    "The regular bills, in due-date order. Mark one paid when the money leaves the account and it moves to the paid list.",
  )}
  <div class="grid grid-3" style="margin-bottom:16px">
    <section class="card"><div class="stat-label">Paid</div><div class="stat-value">${paid.length}</div><div class="stat-note">bills settled</div></section>
    <section class="card"><div class="stat-label">Still to pay</div><div class="stat-value">${unpaid.length}</div><div class="stat-note">${formatMoney(unpaidTotal)} outstanding</div></section>
    <section class="card"><div class="stat-label">Next due</div><div class="stat-value" style="font-size:1.3rem">${unpaid.length ? `${escapeHtml(unpaid.sort((a, b) => a.due.localeCompare(b.due))[0].name)} — ${formatDate(unpaid.sort((a, b) => a.due.localeCompare(b.due))[0].due)}` : "Nothing due"}</div><div class="stat-note">${unpaid.length ? formatMoney(unpaid.sort((a, b) => a.due.localeCompare(b.due))[0].amount) : ""}</div></section>
  </div>
  <section class="card">
    <h2>All bills</h2>
    ${rows}
  </section>`;
}

export function renderReports(state) {
  const monthItems = state.monthly.map((row, index) => ({
    label: row.month.split(" ")[0],
    value: row.spent,
    display: formatMoney(row.spent),
    color: index === state.monthly.length - 1 ? "#c98a1b" : "#1f7a4d",
  }));

  const byCategory = spentByCategory(state);
  const topCategories = state.budgets
    .map((b) => ({ label: b.category, value: byCategory[b.category] || 0 }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)
    .map(
      (item) =>
        `<li><span>${item.label}</span><span class="num">${formatMoney(item.value)} (${Math.round(
          (item.value / totalSpent(state)) * 100,
        )}%)</span></li>`,
    )
    .join("");

  const october = state.monthly[state.monthly.length - 2];
  const november = state.monthly[state.monthly.length - 1];
  const change = november.spent - october.spent;
  const changePct = ((change / october.spent) * 100).toFixed(1);

  return `
  ${pageHead(
    "Reports",
    "Six months of household spending, side by side. November is the gold bar — spending is up a little on October, driven by the winter jackets and the dentist visit.",
  )}
  <section class="card">
    <h2>Monthly spending — June to November 2026</h2>
    ${barChart(monthItems, { height: 280, ariaLabel: "Bar chart of monthly spending from June to November 2026" })}
    <div class="legend"><span>Earlier months</span><span>November 2026</span></div>
  </section>
  <div class="grid grid-2" style="margin-top:16px">
    <section class="card">
      <h2>November vs October</h2>
      <ul class="clean-list">
        <li><span>October spending</span><span class="num">${formatMoney(october.spent)}</span></li>
        <li><span>November spending</span><span class="num">${formatMoney(november.spent)}</span></li>
        <li><span>Change</span><span class="num">+${formatMoney(change)} (+${changePct}%)</span></li>
        <li><span>October income</span><span class="num">${formatMoney(october.income)}</span></li>
        <li><span>November income</span><span class="num">${formatMoney(november.income)}</span></li>
      </ul>
      <p class="muted" style="margin-top:10px">The rise is one-off costs, not a trend: the jackets and the dentist visit will not repeat in December.</p>
    </section>
    <section class="card">
      <h2>Top categories in November</h2>
      <ul class="clean-list">${topCategories}</ul>
      <p class="muted" style="margin-top:10px">Housing alone is ${Math.round(
        ((byCategory["Housing"] || 0) / totalSpent(state)) * 100,
      )}% of all spending — the rent is fixed, so the savings have to come from the smaller categories.</p>
    </section>
  </div>`;
}
