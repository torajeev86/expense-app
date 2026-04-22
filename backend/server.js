import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import expenseRoutes from "./modules/expense/expense.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

/* Routes */
app.use("/api/expenses", expenseRoutes);

/* Health check */
app.get("/", (req, res) => {
  res.send("Expense API Running...");
});

/* Error handler (must be last) */
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});