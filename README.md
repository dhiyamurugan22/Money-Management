# 💰 Money Tracker

A modern mobile application for tracking income, expenses, savings, and monthly spending habits.

The goal of **Money Tracker** is not just to record where your money goes, but to help you **understand your spending habits and make better financial decisions**.

At the end of every month, the app analyzes your financial activity and provides insights about where you're spending the most, where your expenses have increased, and where you can reduce spending to improve your savings.

> 🚧 **Status:** Under Development

---

## ✨ Features

### 💵 Income & Expense Tracking
- Add income and expenses
- Categorize transactions
- Add descriptions and dates
- Track payment methods
- View transaction history

### 📊 Monthly Dashboard
- Total income
- Total expenses
- Total savings
- Savings percentage
- Monthly budget progress
- Spending breakdown by category

### 🧠 Spending Analysis
At the end of each month, the app analyzes your financial activity and identifies:

- Highest spending categories
- Categories where spending increased
- Spending patterns
- Monthly spending trends
- Potential areas to reduce expenses
- Potential savings opportunities

### 💡 Personalized Insights

Instead of only showing numbers, the app will provide actionable insights such as:

> "Your food expenses increased by 18% compared to last month."

> "Reducing your entertainment spending by ₹1,000 could increase your monthly savings."

### 📈 Monthly Comparisons
Compare different months to understand how your spending and savings change over time.

### 🔐 Authentication
- User registration and login
- Secure user-specific financial data
- Protected database access

### 🔔 Notifications
- Expense reminders
- Monthly analysis notifications
- Budget alerts
- Savings-related reminders

### 📱 Mobile First

The application is being developed as a native-style mobile application from the beginning for:

- Android
- iOS

---

# 🛠️ Tech Stack

## Mobile

- **React Native**
- **Expo**
- **TypeScript**
- **Expo Router**

## State Management

- **Zustand**

## Backend & Database

- **Supabase**
- **PostgreSQL**
- **Supabase Authentication**
- **Row Level Security (RLS)**

## Charts & Visualization

- Chart library for spending and savings visualization

## Notifications

- **Expo Notifications**

## Deployment

- **Expo EAS**
  - EAS Build
  - EAS Submit
  - EAS Update

---

# 🏗️ Architecture

The application follows a layered architecture:

```text
                    📱 Mobile App
                         │
                         ↓
              React Native + Expo
                         │
                         ↓
                  UI / Screens
                         │
                         ↓
                  State Management
                     (Zustand)
                         │
                         ↓
                  Service Layer
                         │
              ┌──────────┴──────────┐
              ↓                     ↓
        Supabase Auth          PostgreSQL
                                    │
                                    ↓
                            Financial Data
                                    │
                                    ↓
                           Analysis Engine
                                    │
                                    ↓
                             AI Layer
                              (Later)
```

The analysis engine will initially use deterministic rules and calculations. AI may be integrated later to provide more natural and personalized explanations.

---

# 🗄️ Planned Database Structure

The database will use PostgreSQL through Supabase.

The planned entities include:

```text
Users
  │
  ├── Profiles
  │
  ├── Transactions
  │      ├── Income
  │      └── Expenses
  │
  ├── Categories
  │
  ├── Budgets
  │
  └── Monthly Analysis
```

Every user's financial data will be associated with their account and protected using **Supabase Row Level Security**.

---

# 📱 Planned Screens

### 🏠 Dashboard

The main screen showing:

- Current month's income
- Current month's expenses
- Current savings
- Savings percentage
- Spending categories
- Recent transactions

### ➕ Add Transaction

Users can add:

- Income
- Expense
- Amount
- Category
- Description
- Date
- Payment method

### 📜 Transactions

View and filter all transactions by:

- Type
- Category
- Date
- Amount

### 📊 Analysis

Monthly financial analysis including:

- Spending breakdown
- Savings performance
- Category comparisons
- Previous-month comparison
- Spending warnings
- Savings opportunities

### 💰 Budget

Manage:

- Monthly budget
- Category budgets
- Budget progress
- Budget warnings

### 👤 Profile & Settings

Includes:

- Account information
- Currency
- Categories
- Notifications
- Theme
- Account settings

---

# 🧠 Monthly Analysis Flow

```text
                Month's Transactions
                         │
                         ↓
                Calculate Income
                         │
                         ↓
               Calculate Expenses
                         │
                         ↓
                Calculate Savings
                         │
                         ↓
               Category Breakdown
                         │
                         ↓
               Compare With Previous
                         │
                         ↓
              Identify Spending Trends
                         │
                         ↓
             Find Saving Opportunities
                         │
                         ↓
                  📊 Analysis
```

Example:

```text
Income:          ₹30,000
Expenses:        ₹21,500
Savings:          ₹8,500

Savings Rate:       28.3%
```

The app may then identify:

```text
🍔 Food
₹6,200
↑ 18% from last month

💡 Insight:
Food spending increased significantly this month.

Potential saving:
Reduce food expenses by approximately ₹1,500.
```

---

# 🔒 Security

Financial information is sensitive, so security is an important part of the architecture.

The application will use:

- Supabase Authentication
- PostgreSQL Row Level Security
- User-specific database access
- Secure environment variables
- Protected API/database operations

Sensitive credentials and environment variables will **never be committed to Git**.

---

# 🚀 Development Roadmap

## Phase 1 — Project Foundation
- [ ] Create Expo project
- [ ] Configure TypeScript
- [ ] Configure Expo Router
- [ ] Establish project structure
- [ ] Create design system

## Phase 2 — UI
- [ ] Dashboard
- [ ] Add Transaction
- [ ] Transactions
- [ ] Analysis
- [ ] Budget
- [ ] Profile

## Phase 3 — Supabase
- [ ] Create Supabase project
- [ ] Design PostgreSQL schema
- [ ] Configure authentication
- [ ] Configure Row Level Security
- [ ] Connect mobile app to Supabase

## Phase 4 — Core Functionality
- [ ] Add transactions
- [ ] Edit transactions
- [ ] Delete transactions
- [ ] Transaction filtering
- [ ] Income tracking
- [ ] Expense tracking
- [ ] Budget tracking

## Phase 5 — Analytics
- [ ] Monthly calculations
- [ ] Category analysis
- [ ] Savings calculation
- [ ] Month-to-month comparison
- [ ] Spending trends
- [ ] Savings recommendations

## Phase 6 — Advanced Features
- [ ] Charts
- [ ] Notifications
- [ ] Offline support
- [ ] AI-powered insights
- [ ] Improved personalization

## Phase 7 — Release
- [ ] Testing
- [ ] Performance optimization
- [ ] Android build with EAS
- [ ] iOS build with EAS
- [ ] Google Play deployment
- [ ] App Store deployment

---

# 📂 Planned Project Structure

```text
money-tracker/
│
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx
│   │   ├── transactions.tsx
│   │   ├── analysis.tsx
│   │   ├── budget.tsx
│   │   └── profile.tsx
│   │
│   ├── add-transaction.tsx
│   ├── transaction/
│   │   └── [id].tsx
│   │
│   └── _layout.tsx
│
├── components/
│   ├── ui/
│   ├── dashboard/
│   ├── transaction/
│   └── charts/
│
├── features/
│   ├── auth/
│   ├── transactions/
│   ├── budget/
│   └── analysis/
│
├── services/
│   ├── supabase.ts
│   ├── auth.ts
│   ├── transactions.ts
│   └── analysis.ts
│
├── store/
│   └── appStore.ts
│
├── types/
│   └── database.ts
│
├── utils/
│   ├── calculations.ts
│   ├── currency.ts
│   └── dates.ts
│
├── constants/
│   ├── categories.ts
│   └── theme.ts
│
├── assets/
│
├── .env
├── .gitignore
├── app.json
├── package.json
└── README.md
```

---

# 🎯 Project Goal

Money Tracker aims to transform personal finance tracking from a simple **"Where did my money go?"** experience into a **"How can I manage my money better?"** experience.

The application will help users:

**Track → Understand → Analyze → Improve → Save**

---

## 📌 Future Ideas

Potential features that may be explored later:

- Recurring expenses
- Subscription tracking
- Multiple currencies
- Savings goals
- Custom financial goals
- Export financial reports
- Spending predictions
- Smart budget recommendations
- AI financial assistant
- Advanced financial analytics

---

## 👨‍💻 Development

This project is being built from scratch as a learning and portfolio project, with a focus on understanding the architecture and technologies used rather than relying entirely on generated code.

**Current status:** 🚧 Building the foundation