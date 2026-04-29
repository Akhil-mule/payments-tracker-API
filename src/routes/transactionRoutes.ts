import express from "express";
import {
  addTransaction,
  fetchTransactions,
  fetchBalance,
  removeTransaction
} from "../controllers/transactionController";

const router = express.Router();

router.post("/transactions", addTransaction);
router.get("/transactions", fetchTransactions);
router.get("/balance", fetchBalance);
router.delete("/transactions/:id", removeTransaction);

export default router;