import { TransactionModel } from "../models/TransactionModel";

export const createTransaction = async (
  title: string,
  amount: number,
  type: "income" | "expense"
) => {
  const transaction = await TransactionModel.create({
    title,
    amount,
    type
  });

  return transaction;
};

export const getAllTransactions = async () => {
  return await TransactionModel.find().sort({ createdAt: -1 });
};

export const getBalance = async () => {
  const transactions = await TransactionModel.find();

  let income = 0;
  let expense = 0;

  for (const tx of transactions) {
    if (tx.type === "income") {
      income += tx.amount;
    } else {
      expense += tx.amount;
    }
  }

  return {
    totalIncome: income,
    totalExpense: expense,
    balance: income - expense
  };
};

export const deleteTransaction = async (id: string) => {
  return await TransactionModel.findByIdAndDelete(id);
};