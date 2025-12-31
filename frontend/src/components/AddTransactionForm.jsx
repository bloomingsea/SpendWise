import { useState } from 'react'

function AddTransactionForm({ onAdd }) {
    const [title, setTitle] = useState('')
    const [amount, setAmount] = useState('')
    const [category, setCategory] = useState('Groceries')
    const [type, setType] = useState('expense') // 'income' or 'expense'

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!title || !amount) return

        const numericAmount = parseFloat(amount)
        const finalAmount = type === 'expense' ? -Math.abs(numericAmount) : Math.abs(numericAmount)

        onAdd({
            title,
            amount: finalAmount,
            category,
            date: new Date().toISOString()
        })

        setTitle('')
        setAmount('')
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold mb-4">Add Transaction</h3>
            <div className="flex flex-col gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Type</label>
                    <div className="flex gap-4 mt-1">
                        <label className="flex items-center">
                            <input type="radio" name="type" value="expense" checked={type === 'expense'} onChange={() => setType('expense')} className="mr-2" />
                            Expense
                        </label>
                        <label className="flex items-center">
                            <input type="radio" name="type" value="income" checked={type === 'income'} onChange={() => setType('income')} className="mr-2" />
                            Income
                        </label>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 p-2"
                        placeholder="e.g. Weekly Groceries"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Amount ($)</label>
                    <input
                        type="number"
                        step="0.01"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 p-2"
                        placeholder="0.00"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 p-2"
                    >
                        <option>Groceries</option>
                        <option>Dining Out</option>
                        <option>Rent</option>
                        <option>Salary</option>
                        <option>Entertainment</option>
                        <option>Transport</option>
                        <option>Utilities</option>
                        <option>Other</option>
                    </select>
                </div>

                <button type="submit" className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition">
                    Add Transaction
                </button>
            </div>
        </form>
    )
}

export default AddTransactionForm
