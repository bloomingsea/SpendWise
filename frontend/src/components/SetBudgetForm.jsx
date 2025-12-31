import { useState } from 'react'

function SetBudgetForm({ onSetBudget }) {
    const [category, setCategory] = useState('Groceries')
    const [limit, setLimit] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!limit) return

        onSetBudget({
            category,
            limit: parseFloat(limit)
        })

        setLimit('')
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-lg border border-green-50">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM9 7.5A.75.75 0 0 1 9.75 6.75h4.5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-.75.75h-4.5A.75.75 0 0 1 9 12V7.5ZM9 14.25a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-.75.75h-4.5a.75.75 0 0 1-.75-.75v-4.5Z" clipRule="evenodd" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800">Set Budget</h3>
            </div>
            
            <div className="flex flex-col gap-5">
                <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full rounded-xl border-gray-200 shadow-sm focus:border-green-500 focus:ring-green-500 bg-gray-50 py-2.5 px-4 transition-all"
                    >
                        <option>Groceries</option>
                        <option>Dining Out</option>
                        <option>Entertainment</option>
                        <option>Transport</option>
                        <option>Utilities</option>
                        <option>Other</option>
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Monthly Limit ($)</label>
                    <input
                        type="number"
                        step="0.01"
                        value={limit}
                        onChange={(e) => setLimit(e.target.value)}
                        className="w-full rounded-xl border-gray-200 shadow-sm focus:border-green-500 focus:ring-green-500 bg-gray-50 py-2.5 px-4 transition-all"
                        placeholder="500.00"
                        required
                    />
                </div>

                <button type="submit" className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white font-bold py-3 px-4 rounded-xl hover:shadow-lg hover:from-green-600 hover:to-teal-700 transition-all transform active:scale-95">
                    Set Budget
                </button>
            </div>
        </form>
    )
}

export default SetBudgetForm
