import React from 'react';
import './ExpenseList.css';
import { Expense } from '../../types/expense';
import ExpenseItem from '../ExpenseItem/ExpenseItem';

interface ExpenseListProps {
  expenses: Expense[];
  onUpdateExpense: (id: string, name: string, amount: number) => void;
  onDeleteExpense: (id: string) => void;
  onClearAll: () => void;
}

const ExpenseList: React.FC<ExpenseListProps> = ({
  expenses,
  onUpdateExpense,
  onDeleteExpense,
  onClearAll
}) => {
  return (
    <div className="expense-list">
      {expenses.length === 0 ? (
        <div className="empty-message">
          지출 내역이 없습니다.
        </div>
      ) : (
        <>
          <div className="expense-items">
            {expenses.map((expense) => (
              <ExpenseItem
                key={expense.id}
                expense={expense}
                onUpdate={onUpdateExpense}
                onDelete={onDeleteExpense}
              />
            ))}
          </div>
          <button className="clear-all-btn" onClick={onClearAll}>
            목록 지우기
          </button>
        </>
      )}
    </div>
  );
};

export default ExpenseList;