import * as ExpenseService from "./expense.service.js";
import { successResponse } from "../../utils/responseHandler.js";

// In getExpenses:

/* GET */
export const getExpenses = async (req, res, next) => {
  try {
    const data = await ExpenseService.fetchExpenses();
    successResponse(res, data, "Expenses fetched successfully");
  } catch (err) {
    next(err);
  }
};

/* POST */
export const createExpense = async (req, res, next) => {
  try {
    const result = await ExpenseService.addExpense(req.body);
    successResponse(res, result, "Expenses created successfully");
  } catch (err) {
    next(err);
  }
};

/* DELETE */
export const deleteExpense = async (req, res, next) => {
  try {
    await ExpenseService.removeExpense(req.params.id);
    successResponse(res, null, "Deleted successfully");
  } catch (err) {
    next(err);
  }
};
