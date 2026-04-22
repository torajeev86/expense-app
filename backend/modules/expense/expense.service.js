import * as ExpenseModel from "./expense.model.js";

/* Get all */
export const fetchExpenses = async () => {
  return await ExpenseModel.getAllExpenses();
};

/* Create */
export const addExpense = async (data) => {
  const { title, amount } = data;

  if (!title || !amount) {
    throw new Error("Title and amount are required");
  }

  return await ExpenseModel.createExpense(title, amount);
};

/* Delete */
export const removeExpense = async (id) => {
  return await ExpenseModel.deleteExpense(id);
};