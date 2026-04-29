# Payments Tracker API

A backend API built with Node.js, TypeScript, and Express to manage income and expense transactions, calculate balances, and store data persistently.

## Features
- Add income and expense transactions
- Fetch all transactions
- Calculate total income, total expense, and balance
- Validate incoming request data
- Persist data using a JSON file
- Environment-based configuration

## Tech Stack
- Node.js
- TypeScript
- Express
- Postman
- JSON file storage

## API Endpoints

### Health Check
GET /

### Add Transaction
POST /transactions

Body:
{
  "title": "Lunch",
  "amount": 20,
  "type": "expense"
}

### Get All Transactions
GET /transactions

### Get Balance
GET /balance