import { useState, useEffect } from 'react'
import AddTransactionForm from './components/AddTransactionForm'
import SetBudgetForm from './components/SetBudgetForm'

function App() {
  const [transactions, setTransactions] = useState([])
  const [budgets, setBudgets] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    try {
      const [txRes, budgetRes] = await Promise.all([
        fetch('http://localhost:8000/transactions'),
        fetch('http://localhost:8000/budgets')
      ])
      const txData = await txRes.json()
      const budgetData = await budgetRes.json()

      setTransactions(txData)
      setBudgets(budgetData)
      setLoading(false)
    } catch (err) {
      console.error('Error fetching data:', err)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleAddTransaction = async (newTx) => {
    try {
      const res = await fetch('http://localhost:8000/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTx)
      })
      if (res.ok) {
        fetchData() // Refresh data
      }
    } catch (err) {
      console.error('Error adding transaction:', err)
    }
  }

  const handleSetBudget = async (newBudget) => {
    try {
      const res = await fetch('http://localhost:8000/budgets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBudget)
      })
      if (res.ok) {
        fetchData() // Refresh data
      }
    } catch (err) {
      console.error('Error setting budget:', err)
    }
  }

  // Calculations
  const totalBalance = transactions.reduce((acc, tx) => acc + tx.amount, 0)
  const incomeThisMonth = transactions.filter(tx => tx.amount > 0).reduce((acc, tx) => acc + tx.amount, 0)
  const spendingThisMonth = Math.abs(transactions.filter(tx => tx.amount < 0).reduce((acc, tx) => acc + tx.amount, 0))

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
      {/* Navbar */}
      <nav className="bg-white shadow-sm p-4 flex justify-between items-center sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-blue-600">SpendWise</h1>
        <div className="space-x-4">
          <button className="text-gray-600 hover:text-blue-600">Dashboard</button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="p-4 md:p-8 max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">

        {/* Left Column: Stats & Transactions */}
        <div className="flex-1 space-y-8">

          {/* Header */}
          <header>
            <h2 className="text-3xl font-bold">Dashboard</h2>
            <p className="text-gray-500">Welcome back! Here's your financial overview.</p>
          </header>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Total Balance */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-gray-500 text-sm font-medium uppercase">Total Balance</h3>
              <p className={`text-4xl font-bold mt-2 ${totalBalance >= 0 ? 'text-gray-900' : 'text-red-600'}`}>
                ${totalBalance.toFixed(2)}
              </p>
            </div>

            {/* Monthly Spending */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-gray-500 text-sm font-medium uppercase">This Month's Spending</h3>
              <p className="text-4xl font-bold mt-2">${spendingThisMonth.toFixed(2)}</p>
            </div>
          </div>

          {/* Budget Progress */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold mb-4">Budgets</h3>
            <div className="space-y-6">
              {budgets.map(budget => {
                const spent = Math.abs(transactions
                  .filter(tx => tx.category === budget.category && tx.amount < 0)
                  .reduce((acc, tx) => acc + tx.amount, 0))
                const percent = Math.min((spent / budget.limit) * 100, 100)

                return (
                  <div key={budget.category}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">{budget.category}</span>
                      <span className="text-gray-500">${spent.toFixed(2)} / ${budget.limit.toFixed(2)}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className={`h-2.5 rounded-full ${percent > 90 ? 'bg-red-500' : 'bg-blue-600'}`}
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                  </div>
                )
              })}
              {budgets.length === 0 && <p className="text-gray-400">No budgets set yet.</p>}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-bold mb-4">Recent Transactions</h3>
            <ul className="space-y-4">
              {transactions.slice().reverse().map((tx) => (
                <li key={tx.id} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="font-medium">{tx.title}</p>
                    <p className="text-gray-400 text-sm">{tx.category} • {new Date(tx.date).toLocaleDateString()}</p>
                  </div>
                  <span className={`font-bold ${tx.amount < 0 ? 'text-red-500' : 'text-green-500'}`}>
                    {tx.amount < 0 ? '-' : '+'}${Math.abs(tx.amount).toFixed(2)}
                  </span>
                </li>
              ))}
              {transactions.length === 0 && <p className="text-gray-400">No transactions yet.</p>}
            </ul>
          </div>
        </div>

        {/* Right Column: Actions */}
        <div className="w-full lg:w-80 space-y-6">
          <AddTransactionForm onAdd={handleAddTransaction} />
          <SetBudgetForm onSetBudget={handleSetBudget} />
        </div>

      </main>
    </div>
  )
}

export default App
