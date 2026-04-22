import { useEffect, useState } from "react";
import {
  getExpenses,
  createExpense,
  deleteExpense,
} from "./services/expenseService";

import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

export default function App() {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    const res = await getExpenses();
    setExpenses(res.data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleAdd = async (data) => {
    await createExpense(data);
    fetchExpenses();
  };

  const handleDelete = async (id) => {
    await deleteExpense(id);
    fetchExpenses();
  };

  const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0);

  return (
    <div className="app">
      <h1>Expense Tracker</h1>

      <ExpenseForm onAdd={handleAdd} />

      <h2>Total: ₹{total}</h2>

      <ExpenseList items={expenses} onDelete={handleDelete} />
    </div>
  );
}
