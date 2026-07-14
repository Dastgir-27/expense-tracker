# Personal Expense Tracker (MERN)

A simple full-stack expense tracker built with MongoDB, Express, React, and Node.js. Add, view, and delete expenses, with a running total of everything spent.

## Features

- Add an expense with amount, description, category, and date
- View all expenses, newest first, with color-coded category badges
- Delete individual expenses
- Total amount spent shown in the header
- Responsive layout (single-column form on small screens)

## Project Structure

```
eKalakaar/
├── backend/          # Express + Mongoose REST API
│   ├── models/Expense.js
│   ├── routes/expenses.js
│   ├── server.js
│   └── .env          # PORT and MONGO_URI
└── frontend/         # React (Vite) client
    └── src/
        ├── components/ExpenseForm.jsx
        ├── components/ExpenseList.jsx
        ├── api.js
        └── App.jsx
```

## API Endpoints

| Method | Endpoint             | Description        |
| ------ | -------------------- | ------------------ |
| GET    | `/api/expenses`      | Get all expenses   |
| POST   | `/api/expenses`      | Add a new expense  |
| DELETE | `/api/expenses/:id`  | Delete an expense  |

## Prerequisites

- Node.js 18+
- MongoDB running locally (default: `mongodb://127.0.0.1:27017`)

## Running the App

**1. Start the backend** (port 5000):

```
cd backend
npm install
npm start
```

**2. Start the frontend** (port 5173):

```
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173. The Vite dev server proxies `/api` requests to the backend, so no CORS configuration is needed in development.

## Configuration

Backend settings live in `backend/.env`:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expense-tracker
```
