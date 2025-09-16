import React, { useState } from 'react';
import './ExpenseForm.css';

interface ExpenseFormProps {
  onAddExpense: (name: string, amount: number) => void;
}

const ExpenseForm: React.FC<ExpenseFormProps> = ({ onAddExpense }) => {
  const [expenseName, setExpenseName] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!expenseName.trim() || !expenseAmount.trim()) {
      alert('지출 항목과 비용을 모두 입력해주세요.');
      return;
    }

    const amount = parseInt(expenseAmount);
    if (isNaN(amount) || amount <= 0) {
      alert('올바른 금액을 입력해주세요.');
      return;
    }

    onAddExpense(expenseName.trim(), amount);
    setExpenseName('');
    setExpenseAmount('');
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="expense-name">지출 항목</label>
          <input
            type="text"
            id="expense-name"
            value={expenseName}
            onChange={(e) => setExpenseName(e.target.value)}
            placeholder="예) 렌터카"
          />
        </div>
        <div className="form-group">
          <label htmlFor="expense-amount">비용</label>
          <input
            type="number"
            id="expense-amount"
            value={expenseAmount}
            onChange={(e) => setExpenseAmount(e.target.value)}
            placeholder="0"
            min="0"
          />
        </div>
      </div>
      <button type="submit" className="submit-btn">
        제출
      </button>
    </form>
  );
};

export default ExpenseForm;