from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

app = FastAPI()

# Configure CORS
origins = [
    "http://localhost:5173",  # Vite default port
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Data Models ---
class Transaction(BaseModel):
    id: Optional[int] = None
    title: str
    amount: float  # Positive for income, negative for expense
    category: str
    date: str = datetime.now().isoformat()

class Budget(BaseModel):
    category: str
    limit: float

# --- In-Memory Storage ---
transactions: List[Transaction] = [
    Transaction(id=1, title="Salary", amount=5000.0, category="Income", date=datetime.now().isoformat()),
    Transaction(id=2, title="Groceries", amount=-150.0, category="Groceries", date=datetime.now().isoformat()),
    Transaction(id=3, title="Rent", amount=-1200.0, category="Rent", date=datetime.now().isoformat()),
]

budgets: List[Budget] = [
    Budget(category="Groceries", limit=500.0),
    Budget(category="Dining Out", limit=200.0),
]

# --- Endpoints ---

@app.get("/")
def read_root():
    return {"message": "Welcome to SpendWise API"}

@app.get("/api/health")
def health_check():
    return {"status": "healthy"}

# Transactions
@app.get("/transactions", response_model=List[Transaction])
def get_transactions():
    return transactions

@app.post("/transactions", response_model=Transaction)
def add_transaction(transaction: Transaction):
    transaction.id = len(transactions) + 1
    # Ensure date is set if not provided (though model default handles it)
    if not transaction.date:
         transaction.date = datetime.now().isoformat()
    transactions.append(transaction)
    return transaction

# Budgets
@app.get("/budgets", response_model=List[Budget])
def get_budgets():
    return budgets

@app.post("/budgets", response_model=Budget)
def set_budget(budget: Budget):
    # Check if budget for category exists, update it
    for b in budgets:
        if b.category == budget.category:
            b.limit = budget.limit
            return b
    # Otherwise add new
    budgets.append(budget)
    return budget
