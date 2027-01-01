import React from 'react';
import { formatPaise } from '../utils/money';

export default function ExpenseList({ expenses, loading, onEdit, onDelete }) {

  const renderSplitDetails = (splits) => {
    return splits.map(({ user_id, user_name, share_paise, percentage_bps }) => {
      const percentage = percentage_bps !== null
        ? ` (${(percentage_bps / 100).toFixed(2)}%)`
        : '';

      return (
        <span key={user_id} className="split-chip">
          {user_name}: {formatPaise(share_paise)}{percentage}
        </span>
      );
    });
  };

  const renderExpense = (expense) => {
    return (
      <div key={expense.id} className="expense-item">
        <div className="expense-main">
          <div>
            <strong>{expense.description}</strong>
            <div className="muted">
              Paid by <strong>{expense.paid_by_name}</strong> · {expense.expense_date} ·{' '}
              <span className="badge">{expense.split_type}</span>
            </div>
          </div>

          <div className="expense-right">
            <strong className="expense-amount">
              {formatPaise(expense.amount_paise)}
            </strong>

            <div className="expense-actions">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onEdit(expense)}
              >
                Edit
              </button>

              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => onDelete(expense)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>

        <div className="split-chips">
          {renderSplitDetails(expense.splits)}
        </div>
      </div>
    );
  };

  let expenseContent;

  if (loading) {
    expenseContent = <p className="muted">Loading expenses...</p>;
  } else if (expenses.length === 0) {
    expenseContent = (
      <p className="muted">
        No expenses recorded yet. Add the first shared expense above.
      </p>
    );
  } else {
    expenseContent = (
      <div className="expense-list">
        {expenses.map(renderExpense)}
      </div>
    );
  }

  return (
    <div className="card">
      <h3>Expense History ({expenses.length})</h3>
      {expenseContent}
    </div>
  );
}
