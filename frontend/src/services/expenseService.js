import api from "./api";
import { API_ENDPOINTS } from "../constants/endpoints";

// GET all expenses
export const getExpenses = async () => {
  const { data } = await api.get(API_ENDPOINTS.EXPENSES);
  return data; // 👈 return ONLY array
};

// CREATE expense
export const createExpense = async (expenseData) => {
  const { data } = await api.post(API_ENDPOINTS.EXPENSES, expenseData);
  return data;
};

// DELETE expense
export const deleteExpense = async (id) => {
  const { data } = await api.delete(`${API_ENDPOINTS.EXPENSES}/${id}`);
  return data;
};
