# The Family Ledger — Household Budget Planner

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/competitions/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/ditkan/household-budget-20261126/rank.svg)](https://make.fun/competitions/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/ditkan/household-budget-20261126/reward.svg)](https://make.fun/competitions/best-household-budget-site-20261126-1457)

A household budget site for a family that wants to know exactly where every
dollar goes — built for the [make.fun best household budget site bounty](https://make.fun/competitions/best-household-budget-site-20261126-1457).

## What it does

The Family Ledger plans one fictional family's month — the Hartono family,
November 2026 — across six pages, each reached from the top navigation:

- **Dashboard** — income ($6,150.00), spending ($2,961.05), money left
  ($2,388.95), a bar chart of spending by category and a donut of where the
  money went, plus bills coming up and savings made this month.
- **Transactions** — all 30 spending transactions with real figures, a
  working category filter, and a form to add a transaction: it joins the
  list and updates every total on the site at once, and is kept in the
  browser's own storage.
- **Budgets** — a monthly limit per category with a progress bar, amount
  spent, amount left, and a warning colour as a category nears its cap.
- **Savings Goals** — four goals (Emergency Fund, Family Holiday, New
  Laptop, Kids' Education) with progress bars; topping up a goal moves its
  bar and the dashboard's savings figure.
- **Bills** — regular bills in due-date order with paid / due-soon /
  upcoming status; marking one paid updates the counts.
- **Reports** — six months of spending as a bar chart, a November-vs-October
  comparison, and the top spending categories.

## How to run it

The site is plain static files under `app/` with no build step and no
network request — every script, stylesheet and image is a file of its own.

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser or on a phone.

## Layout

- `app/index.html` — the page shell and navigation
- `app/style.css` — the look: layout, cards, bars, tables, phone layout
- `app/data.js` — the family's budget data and the store (one source of truth)
- `app/charts.js` — the SVG bar and donut charts, drawn from the data
- `app/views.js` — one renderer per page
- `app/main.js` — the hash router and the wiring for every control
- `main.ts` — hands the site in: copies `app/` and `screenshots/` and writes
  the dossier with `vendor/makefun-frontend.ts`
- `screenshots/` — four real renders of the site running (desktop dashboard,
  transactions, budgets, phone dashboard)

## License

MIT — see [LICENSE](LICENSE).
