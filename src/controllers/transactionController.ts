import { Request, Response } from "express";
import {
  createTransaction,
  getAllTransactions,
  getBalance,
  deleteTransaction
} from "../service/transactionService";

export const addTransaction = async (req: Request, res: Response) => {
  try {
    const { title, amount, type } = req.body;

    if (!title || !amount || !type) {
      return res.status(400).json({
        message: "All fields (title, amount, type) are required"
      });
    }

    if (typeof amount !== "number") {
      return res.status(400).json({
        message: "Amount must be a number"
      });
    }

    if (type !== "income" && type !== "expense") {
      return res.status(400).json({
        message: "Type must be either 'income' or 'expense'"
      });
    }

    const transaction = await createTransaction(title, amount, type);

    res.status(201).json({
      message: "Transaction added",
      data: transaction
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong"
    });
  }
};

export const fetchTransactions = async (req: Request, res: Response) => {
  try {
    const transactions = await getAllTransactions();

    res.json({
      data: transactions
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong"
    });
  }
};

export const fetchBalance = async (req: Request, res: Response) => {
  try {
    const balanceData = await getBalance();

    res.json(balanceData);
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong"
    });
  }
};

export const removeTransaction = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: "Transaction id is required"
      });
    }

    const deletedTransaction = await deleteTransaction(id);

    if (!deletedTransaction) {
      return res.status(404).json({
        message: "Transaction not found"
      });
    }

    res.json({
      message: "Transaction deleted",
      data: deletedTransaction
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong"
    });
  }
};