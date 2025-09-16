import React, { useState } from 'react';
import './ExpenseItem.css';
import { Expense } from '../../types/expense';

interface ExpenseItemProps {
  expense: Expense;
  onUpdate: (id: string, name: string, amount: number) => void;
  onDelete: (id: string) => void;
}

const ExpenseItem: React.FC<ExpenseItemProps> = ({ expense, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(expense.name);
  const [editAmount, setEditAmount] = useState(expense.amount.toString());

  const handleEdit = () => {
    setIsEditing(true);
    setEditName(expense.name);
    setEditAmount(expense.amount.toString());
  };

  const handleSave = () => {
    if (!editName.trim() || !editAmount.trim()) {
      alert('지출 항목과 비용을 모두 입력해주세요.');
      return;
    }

    const amount = parseInt(editAmount);
    if (isNaN(amount) || amount <= 0) {
      alert('올바른 금액을 입력해주세요.');
      return;
    }

    onUpdate(expense.id, editName.trim(), amount);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditName(expense.name);
    setEditAmount(expense.amount.toString());
  };

  const handleDelete = () => {
    if (window.confirm('이 항목을 삭제하시겠습니까?')) {
      onDelete(expense.id);
    }
  };

  return (
    <div className="expense-item">
      {isEditing ? (
        <div className="expense-item-edit">
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            className="edit-name-input"
          />
          <input
            type="number"
            value={editAmount}
            onChange={(e) => setEditAmount(e.target.value)}
            className="edit-amount-input"
            min="0"
          />
          <div className="edit-buttons">
            <button onClick={handleSave} className="save-btn">
              저장
            </button>
            <button onClick={handleCancel} className="cancel-btn">
              취소
            </button>
          </div>
        </div>
      ) : (
        <div className="expense-item-view">
          <div className="expense-info">
            <span className="expense-name">{expense.name}</span>
            <span className="expense-amount">{expense.amount}</span>
          </div>
          <div className="action-buttons">
            <button onClick={handleEdit} className="edit-btn">
              ✏️
            </button>
            <button onClick={handleDelete} className="delete-btn">
              🗑️
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseItem;