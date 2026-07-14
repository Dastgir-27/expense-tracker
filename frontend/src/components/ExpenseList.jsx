const CATEGORY_COLORS = {
  Food: '#f59e0b',
  Travel: '#3b82f6',
  Shopping: '#ec4899',
  Bills: '#ef4444',
  Entertainment: '#8b5cf6',
  Health: '#10b981',
  Other: '#6b7280',
};

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return <p className="empty-state">No expenses yet. Add your first one above! 🎉</p>;
  }

  return (
    <ul className="expense-list">
      {expenses.map((expense) => (
        <li key={expense._id} className="expense-item">
          <span
            className="category-badge"
            style={{ backgroundColor: CATEGORY_COLORS[expense.category] || CATEGORY_COLORS.Other }}
          >
            {expense.category}
          </span>
          <div className="expense-details">
            <span className="expense-description">{expense.description}</span>
            <span className="expense-date">{formatDate(expense.date)}</span>
          </div>
          <span className="expense-amount">
            ₹{expense.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <button
            className="btn-delete"
            onClick={() => onDelete(expense._id)}
            title="Delete expense"
            aria-label={`Delete ${expense.description}`}
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}
