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
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-lg border border-blue-50">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                        <path d="M12 7.5a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z" />
                        <path fillRule="evenodd" d="M1.5 4.875C1.5 3.839 2.34 3 3.375 3h17.25c1.035 0 1.875.84 1.875 1.875v9.75c0 1.036-.84 1.875-1.875 1.875H3.375A1.875 1.875 0 0 1 1.5 14.625v-9.75ZM8.25 9.75a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM18.75 9a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V9.75a.75.75 0 0 0-.75-.75h-.008ZM4.5 9.75A.75.75 0 0 1 5.25 9h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H5.25a.75.75 0 0 1-.75-.75V9.75Z" clipRule="evenodd" />
                        <path d="M2.25 18a.75.75 0 0 0 0 1.5c5.4 0 10.63.722 15.6 2.075 1.19.324 2.4-.558 2.4-1.82V18.75a.75.75 0 0 0-.75-.75H2.25Z" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800">Add Transaction</h3>
            </div>
            
            <div className="flex flex-col gap-5">
                <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Type</label>
                    <div className="flex gap-4 p-1 bg-gray-50 rounded-lg border border-gray-100">
                        <label className={`flex-1 flex items-center justify-center py-2 rounded-md cursor-pointer transition-all font-medium ${type === 'expense' ? 'bg-white text-red-600 shadow-sm border border-gray-100' : 'text-gray-500 hover:bg-gray-100'}`}>
                            <input type="radio" name="type" value="expense" checked={type === 'expense'} onChange={() => setType('expense')} className="sr-only" />
                            Expense
                        </label>
                        <label className={`flex-1 flex items-center justify-center py-2 rounded-md cursor-pointer transition-all font-medium ${type === 'income' ? 'bg-white text-green-600 shadow-sm border border-gray-100' : 'text-gray-500 hover:bg-gray-100'}`}>
                            <input type="radio" name="type" value="income" checked={type === 'income'} onChange={() => setType('income')} className="sr-only" />
                            Income
                        </label>
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full rounded-xl border-gray-200 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 py-2.5 px-4 transition-all"
                        placeholder="e.g. Weekly Groceries"
                        required
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Amount ($)</label>
                    <input
                        type="number"
                        step="0.01"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full rounded-xl border-gray-200 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 py-2.5 px-4 transition-all"
                        placeholder="0.00"
                        required
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full rounded-xl border-gray-200 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 py-2.5 px-4 transition-all"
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

                <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-4 rounded-xl hover:shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all transform active:scale-95">
                    Add Transaction
                </button>
            </div>
        </form>
    )
}

export default AddTransactionForm
