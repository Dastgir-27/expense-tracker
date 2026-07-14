import { useEffect, useState } from 'react';
import ExpenseForm from './components/ExpenseForm.jsx';
import ExpenseList from './components/ExpenseList.jsx';
import { getExpenses, addExpense, deleteExpense } from './api.js';

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getExpenses()
      .then(setExpenses)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = async (expense) => {
    const created = await addExpense(expense);
    setExpenses((prev) =>
      [created, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date))
    );
  };

  const handleDelete = async (id) => {
    try {
      await deleteExpense(id);
      setExpenses((prev) => prev.filter((e) => e._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="container">
      <header className="header">
        <h1>💰 Expense Tracker</h1>
        <div className="total-card">
          <span className="total-label">Total Spent</span>
          <span className="total-amount">
            ₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>
      </header>

      <ExpenseForm onAdd={handleAdd} />

      {error && (
        <p className="error-banner" onClick={() => setError('')}>
          {error} (click to dismiss)
        </p>
      )}

      {loading ? (
        <p className="empty-state">Loading expenses…</p>
      ) : (
        <ExpenseList expenses={expenses} onDelete={handleDelete} />
      )}
    </div>
  );
}
