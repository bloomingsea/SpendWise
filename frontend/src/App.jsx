import { useState, useEffect, useCallback } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import AddTransactionForm from './components/AddTransactionForm'
import SetBudgetForm from './components/SetBudgetForm'
import BudgetChart from './components/BudgetChart'

function App() {
  const [transactions, setTransactions] = useState([])
  const [budgets, setBudgets] = useState([])

  const fetchData = useCallback(async () => {
    try {
      const [txRes, budgetRes] = await Promise.all([
        fetch('http://localhost:8000/transactions'),
        fetch('http://localhost:8000/budgets')
      ])
      const txData = await txRes.json()
      const budgetData = await budgetRes.json()

      setTransactions(txData)
      setBudgets(budgetData)
    } catch (err) {
      console.error('Error fetching data:', err)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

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
  const spendingThisMonth = Math.abs(transactions.filter(tx => tx.amount < 0).reduce((acc, tx) => acc + tx.amount, 0))

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 font-sans flex flex-col">
      <Header />

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-8 max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-8">

        {/* Left Column: Stats & Transactions */}
        <div className="flex-1 space-y-8">

          {/* Header */}
          <header>
            <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Dashboard
            </h2>
            <p className="text-gray-500 font-medium">Welcome back! Here's your financial overview.</p>
          </header>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Total Balance */}
            <div className="relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-700 p-6 rounded-2xl shadow-lg text-white">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>
              <h3 className="text-blue-100 text-sm font-semibold uppercase tracking-wider">Total Balance</h3>
              <p className="text-4xl font-bold mt-2">
                ${totalBalance.toFixed(2)}
              </p>
            </div>

            {/* Monthly Spending */}
            <div className="relative overflow-hidden bg-gradient-to-br from-purple-500 to-pink-600 p-6 rounded-2xl shadow-lg text-white">
               <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>
              <h3 className="text-purple-100 text-sm font-semibold uppercase tracking-wider">This Month's Spending</h3>
              <p className="text-4xl font-bold mt-2">${spendingThisMonth.toFixed(2)}</p>
            </div>
          </div>

          {/* Budget Chart (Replaced List) */}
          <BudgetChart budgets={budgets} transactions={transactions} />

          {/* Recent Transactions */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
             <div className="flex items-center gap-2 mb-6">
                <span className="p-2 bg-green-100 text-green-600 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M10.464 8.746c.927-1.27 2.749-1.27 3.676 0l5.491 7.532c.85 1.166-.081 2.722-1.55 2.722h-11.99c-1.469 0-2.4-1.556-1.55-2.722l5.922-8.122ZM2.25 21.75a.75.75 0 0 0 .75.75h18a.75.75 0 0 0 .75-.75v-2a.75.75 0 0 0-.75-.75H3a.75.75 0 0 0-.75.75v2Z" />
                    </svg>
                </span>
                <h3 className="text-xl font-bold text-gray-800">Recent Transactions</h3>
            </div>
            
            <ul className="space-y-3">
              {transactions.slice().reverse().map((tx) => (
                <li key={tx.id} className="group flex justify-between items-center p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-sm
                        ${tx.amount < 0 ? 'bg-red-100 text-red-500' : 'bg-green-100 text-green-500'}`}>
                        {tx.amount < 0 ? '↓' : '↑'}
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">{tx.title}</p>
                      <p className="text-gray-400 text-xs font-medium uppercase tracking-wide">{tx.category} • {new Date(tx.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <span className={`font-bold text-lg ${tx.amount < 0 ? 'text-red-500' : 'text-green-500'}`}>
                    {tx.amount < 0 ? '-' : '+'}${Math.abs(tx.amount).toFixed(2)}
                  </span>
                </li>
              ))}
              {transactions.length === 0 && (
                  <div className="text-center py-8 text-gray-400">
                      <p>No transactions yet.</p>
                      <p className="text-sm">Add one to get started!</p>
                  </div>
              )}
            </ul>
          </div>
        </div>

        {/* Right Column: Actions */}
        <div className="w-full lg:w-96 space-y-6">
          <AddTransactionForm onAdd={handleAddTransaction} />
          <SetBudgetForm onSetBudget={handleSetBudget} />
        </div>

      </main>
      
      <Footer />
    </div>
  )
}


export default App
