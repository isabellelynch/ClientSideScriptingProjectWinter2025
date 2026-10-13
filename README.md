# Finance Manager

**Author:** Isabelle Lynch (T00264026)
**Module:** Client-Side Scripting (Year 2)

A browser-based personal finance tracker built with HTML, CSS and vanilla JavaScript. Users can register, log in, record income and expenditure, filter their transactions, and view their finances as charts. All data is stored in the browser using `localStorage`, so no server or database is needed.

---

## Features

### Accounts
- **Register** with a name, username and password, each validated on the client:
  - Name: letters only.
  - Username: more than 6 characters, at least one digit, at least one special character, and must not already exist.
  - Password: more than 10 characters, at least one digit and at least one special character.
- **Log in** with a stored username and password. If no users exist yet, the user is directed to the register page.
- **Log out** from the home or graphs page.
- The home and graphs pages are protected: visiting them without logging in redirects to the login page.

### Transactions (home page)
- Add a transaction with a **type** (Income / Expenditure), **category**, **amount** and **date**.
  - Income categories: Wages, Rental, Interest, Other.
  - Expenditure categories: Rent, Groceries, Entertainment, Other.
  - Choosing **Other** shows a text box for a custom category (letters only, at least 4 characters).
- Amount validation: numbers only, greater than zero, one decimal point, at most two decimal places.
- Dates in the future are rejected (the date picker defaults to today).
- An expenditure that would take the balance below zero is rejected.
- **Delete** a transaction from the table. Deleting an income that would take the balance below zero is blocked.
- Summary cards show the **current balance**, **total income** and **total expenditure**.
- **Reset Page** clears all transactions and totals.

### Filters
- Click **Show Filters** to filter the table by type, category (partial, case-insensitive match), minimum amount and maximum amount.
- **Reset Filters** shows all transactions again.

### Graphs page
Three doughnut charts built with [Chart.js](https://www.chartjs.org/):
1. Income vs Expenditure
2. Income by category
3. Expenditure by category

If there is no data for a chart, a message is shown instead of an empty chart. A **Home** button returns to the transactions page.

### Session timer
Each logged-in page shows a 10-minute countdown. When it reaches zero a popup appears; closing it within 5 seconds restarts the timer, otherwise the user is logged out.

---

## File structure

| File | Purpose |
|------|---------|
| `login.html` | Login page (entry point) |
| `newUser.html` | Registration page |
| `IsabelleLynchTransactionsProject.html` | Home page: add, view, delete and filter transactions |
| `graph.html` | Charts of income and expenditure |
| `IsabelleLynch.js` | All JavaScript; each page is identified by the `data-page` attribute on `<body>` |
| `isabelleLynch.css` | Shared stylesheet |
| `favicon.png` | Site icon |

---

## How to run

1. Keep all the files together in one folder.
2. Open **`login.html`** in a modern browser (Chrome, Edge, Firefox or Safari).
3. Click **Register Here** to create an account, then add transactions.

An internet connection is needed for the charts (Chart.js) and the Playfair Display font, which load from CDNs. Everything else works offline.

> Tip: some browsers restrict `localStorage` for files opened directly with `file://`. If data doesn't save, run a simple local server from the project folder, e.g. `python -m http.server`, and open `http://localhost:8000/login.html`. The VS Code "Live Server" extension also works.

---

## How data is stored

Everything is kept in the browser's `localStorage`:

| Key | Contents |
|-----|----------|
| `users` | Array of `{ name, username, password }` |
| `index` | Index of the logged-in user in `users` (`-1` when logged out) |
| `transactionsStore` | Array of `{ id, type, category, amount, date }` |
| `income`, `expenditure`, `balance` | Running totals |

Transactions belong to the current session: they are cleared on login and logout. User accounts are kept.

---

## Known limitations

These are expected for a client-side-only project:
- Passwords are stored in plain text in `localStorage`; a real application would hash them and keep them on a server.
- Transactions are not saved per user and are cleared at each login/logout.
- Data lives only in the current browser; clearing site data removes it.

---

## Changes made during review

Bugs fixed:
- **Stylesheet:** the first line used a `//` comment, which is not valid CSS and broke the first rule (the `*` reset). Changed to `/* */`.
- **Login/register navigation:** `window.close()` + `window.open()` is blocked or opens new tabs in most browsers. Replaced with normal page navigation.
- **First-user login crashed:** `showPopup()` returns nothing, so calling `.addEventListener` on its result threw an error. It now redirects to registration when the popup is closed.
- **Deleting transactions:** rows were removed by position (`id - 1`), which deleted the wrong transaction after any earlier delete. They are now removed by ID.
- **Lost transactions:** adding a transaction updated a separate copy of the list, so a later delete or filter overwrote new transactions in storage. Add, delete and filter now share one list.
- **Amounts like 0.50 were rejected** (`parseInt("0.50")` is 0). Now uses `parseFloat`. Amounts such as `1.2.3` are now rejected.
- **Future dates changed the balance:** the date was validated after the totals were updated. It is now checked first.
- **Floating-point totals** (e.g. €0.30000000000000004) are now rounded and shown with two decimal places.
- **Session timer:** closing the expiry popup re-opened it, listeners piled up each time, and the countdown nested a `<p>` inside a `<p>`. Fixed; expiry now properly logs the user out.
- **Balance showed NaN** if storage was empty; totals now default to 0.
- **Graphs page:** removed the bar-chart `scales` option from the doughnut charts, fixed the canvas margins that overflowed the page, and added a message when there is no data.

Improvements:
- Home and graphs pages redirect to login when nobody is logged in.
- Added a **Home** button on the graphs page and a **Login Here** link on the register page.
- Filters are case-insensitive and warn when min is greater than max.
- Custom "Other" categories are capitalised; the date picker no longer allows future dates.
- HTML fixes: duplicate `id`s on the graphs page changed to classes, a mismatched `<label for>` on the login page, a `<label>` pointing at a non-existent element, and explicit `type="button"` on non-submit buttons.
- Loaded the Playfair Display font from Google Fonts (it was referenced in the CSS but never loaded), and let the transactions table scroll when the window is narrow.
