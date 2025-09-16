import React, { useState } from 'react';
import './App.css';
import { Expense } from './types/expense';
import ExpenseForm from './components/ExpenseForm/ExpenseForm';
import ExpenseList from './components/ExpenseList/ExpenseList';

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const addExpense = (name: string, amount: number) => {
    const newExpense: Expense = {
      id: Date.now().toString(),
      name,
      amount
    };
    setExpenses([...expenses, newExpense]);
  };

  const updateExpense = (id: string, name: string, amount: number) => {
    setExpenses(expenses.map(expense =>
      expense.id === id ? { ...expense, name, amount } : expense
    ));
  };

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

  const clearAllExpenses = () => {
    setExpenses([]);
  };

  const calculateTotal = () => {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>예산 계산기</h1>
      </header>

      <main className="app-main">
        <ExpenseForm onAddExpense={addExpense} />
        <ExpenseList
          expenses={expenses}
          onUpdateExpense={updateExpense}
          onDeleteExpense={deleteExpense}
          onClearAll={clearAllExpenses}
        />
        <div className="total-amount">
          총지출: {calculateTotal()}원
        </div>
      </main>
    </div>
  );
}

export default App;