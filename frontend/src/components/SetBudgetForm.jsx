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
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold mb-4">Set Budget</h3>
            <div className="flex flex-col gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 p-2"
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
                    <label className="block text-sm font-medium text-gray-700">Monthly Limit ($)</label>
                    <input
                        type="number"
                        step="0.01"
                        value={limit}
                        onChange={(e) => setLimit(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 p-2"
                        placeholder="500.00"
                        required
                    />
                </div>

                <button type="submit" className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition">
                    Set Budget
                </button>
            </div>
        </form>
    )
}

export default SetBudgetForm
