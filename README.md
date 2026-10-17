# Money Tracker — Frontend

A personal finance mobile application built to help users track their income and expenses, understand their spending habits, and analyze their finances month by month.

## Overview

The Money Tracker app allows users to record income and expenses, automatically categorize transactions based on the information entered, and view monthly financial analysis to understand where their money goes.

## Features

- **Income Tracking:** Record money received with an amount and description.
- **Expense Tracking:** Record money spent with an amount and description.
- **Home-Screen Widget:** Add income or expenses directly from the mobile home screen without opening the app.
- **Automatic Categorization:** Automatically categorize transactions based on their entered information. Manual categorization is not available.
- **Monthly Financial Analysis:** View income, expenses, spending categories, and spending patterns for individual months.
- **Monthly History:** Select a particular month to view its financial analysis.
- **Spending Insights:** Identify categories with higher spending and areas where expenses could potentially be reduced.

## Technology Stack

- **React Native** — Mobile application development
- **Expo** — React Native development platform
- **TypeScript** — Type-safe development
- **Expo Router** — Application navigation
- **Zustand** — State management
- **Supabase** — Authentication and database services
- **PostgreSQL** — Relational database

## Repository Structure

This repository contains only the frontend application. The backend will be maintained in a separate repository.

```text
money-tracker-frontend/
├── app/
├── components/
├── assets/
├── constants/
├── hooks/
├── stores/
├── services/
├── types/
├── app.json
├── package.json
├── tsconfig.json
└── README.md
```

*The folder structure represents the planned organization and may change during development.*

## Getting Started

### Prerequisites

- Node.js (LTS version)
- npm
- Expo Go or an Android/iOS development environment

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate into the project directory:

   ```bash
   cd money-tracker-frontend
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the Expo development server:

   ```bash
   npx expo start
   ```

5. Follow the Expo CLI instructions to run the application on a supported device or emulator.

## Backend Integration

The frontend will communicate with the separately maintained backend repository through APIs.

Supabase will provide authentication and database services as defined by the project architecture.

## Project Goals

- Make income and expense tracking simple.
- Reduce the effort required to record transactions.
- Automatically categorize transactions without manual categorization.
- Help users understand their monthly spending habits.
- Make financial analysis accessible for any selected month.

## License

No license has been specified yet.
