import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    amount: {
      type: Number,
      required: true
    },
    type: {
      type: String,
      enum: ["income", "expense"],
      required: true
    }
  },
  {
    timestamps: true
  }
);

export const TransactionModel = mongoose.model("Transaction", transactionSchema);