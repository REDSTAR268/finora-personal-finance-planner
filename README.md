# Finora — Personal Finance Planner

**Finora** is a modern personal finance management application built with React. It helps users track their income and expenses, manage monthly budgets, monitor savings goals, and understand their financial activity through reports.

The application features a responsive interface, light and dark themes, customizable settings, and browser-based data persistence.

## Features

### 1. Dashboard
- View total income and expenses.
- Monitor available balance.
- Track monthly savings.
- View recent transactions.
- Monitor budget and savings goal progress.

### 2. Transaction Management
- Add income and expense transactions.
- Enter descriptions, amounts, categories, and dates.
- Search transactions.
- Filter transactions by type.
- Delete transactions.
- Export transaction records as CSV.

### 3. Budget Management
- Create monthly budgets for spending categories.
- Set spending limits.
- Track the amount spent.
- View remaining budget.
- Monitor spending progress.
- Identify when spending exceeds a budget.

### 4. Savings Goals
- Create personalized savings goals.
- Set target amounts.
- Record initial savings.
- Add contributions to existing goals.
- Track savings progress.
- Delete completed or unwanted goals.

### 5. Financial Reports
- View total income and expenses.
- Monitor net balance.
- Compare income and expenses over time.
- Analyze expenses by category.
- View financial summaries.
- Download reports as CSV.
- Export transactions.
- Print reports or save them as PDF.

### 6. Settings and Personalization
- Customize your display name.
- Switch between light and dark themes.
- Choose your preferred date format:
  - DD/MM/YYYY
  - MM/DD/YYYY
  - YYYY-MM-DD
- Enable or disable compact mode.
- Save or reset preferences.

### 7. Additional Features
- Responsive desktop, tablet, and mobile layouts.
- Mobile navigation drawer.
- Animated starfield background.
- Notification center.
- Browser localStorage persistence.
- Automatic financial calculations.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | User interface |
| JavaScript (ES6+) | Application logic |
| JSX | Component structure |
| Tailwind CSS v4 | Styling |
| CSS | Custom visual effects and animations |
| React Router | Page navigation |
| Vite | Development server and build tool |
| localStorage | Browser-based data persistence |
| ESLint | Code quality and error checking |

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/REDSTAR268/finora-personal-finance-planner.git
```

**2. Enter the project directory**

```bash
cd finora-personal-finance-planner
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit:

```text
http://localhost:5173/
```

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production application |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check code quality using ESLint |

## Project Structure

```text
personal-finance-planner/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── forms/
│   │   │   └── Transactions.jsx
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── NotificationCenter.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Starfield.jsx
│   │   ├── SummaryCard.jsx
│   │   └── TransactionCard.jsx
│   │
│   ├── data/
│   │   └── categories.js
│   │
│   ├── pages/
│   │   ├── Budgets.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Reports.jsx
│   │   ├── SavingsGoals.jsx
│   │   └── Settings.jsx
│   │
│   ├── utils/
│   │   ├── calculations.js
│   │   ├── date.js
│   │   └── exportData.js
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## Data Storage

Finora uses the browser's **localStorage** to save application data and user preferences.

This means:

- Your saved data normally remains available after refreshing the page.
- Your preferences are saved in the browser.
- Data is stored locally rather than synchronized through a cloud database.
- Clearing browser storage can remove saved application data.

For this reason, users should export important financial records regularly.

## Currency

The application uses **Nigerian Naira (₦)** for financial amounts.

## Version

**Finora v2.1.0**

## Project Goals

Finora was developed to demonstrate practical React development skills, including:

- Reusable React components.
- Props and state management.
- React Hooks (`useState` and `useEffect`).
- React Router navigation.
- Controlled forms and user input.
- Array methods such as `.map()`, `.filter()`, and `.reduce()`.
- Dynamic financial calculations.
- Conditional rendering.
- localStorage integration.
- Responsive UI development.

## License

This project is available for educational and personal portfolio purposes.
