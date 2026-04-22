import db from "../../config/db.js";

/* Get all expenses */
export const getAllExpenses = async () => {
  const [rows] = await db.query(
    "SELECT * FROM expenses ORDER BY id DESC"
  );
  return rows;
};

/* Create expense */
export const createExpense = async (title, amount) => {
  const [result] = await db.query(
    "INSERT INTO expenses (title, amount) VALUES (?, ?)",
    [title, amount]
  );
  return result;
};

/* Delete expense */
export const deleteExpense = async (id) => {
  await db.query("DELETE FROM expenses WHERE id = ?", [id]);
};