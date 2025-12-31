import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

function BudgetChart({ budgets, transactions }) {
  // Process data: Calculate spent amount for each budget category
  const data = budgets.map(budget => {
    const spent = Math.abs(
      transactions
        .filter(tx => tx.category === budget.category && tx.amount < 0)
        .reduce((acc, tx) => acc + tx.amount, 0)
    );
    return {
      name: budget.category,
      Spent: parseFloat(spent.toFixed(2)),
      Limit: budget.limit,
    };
  });

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 bg-white/50 rounded-xl border-2 border-dashed border-gray-200 text-gray-400">
        <p>No budgets set yet.</p>
        <p className="text-sm">Add a budget to see the chart.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-purple-100">
      <h3 className="text-xl font-bold mb-6 text-gray-800 flex items-center gap-2">
        <span className="p-2 bg-purple-100 text-purple-600 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M2.25 13.5a8.25 8.25 0 0 1 8.25-8.25.75.75 0 0 1 .75.75v6.75H18a.75.75 0 0 1 .75.75 8.25 8.25 0 0 1-16.5 0Z" clipRule="evenodd" />
                <path fillRule="evenodd" d="M12.75 3a.75.75 0 0 1 .75-.75 8.25 8.25 0 0 1 8.25 8.25.75.75 0 0 1-.75.75h-7.5a.75.75 0 0 1-.75-.75V3Z" clipRule="evenodd" />
            </svg>
        </span>
        Budget Overview
      </h3>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
            <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#6b7280', fontSize: 12 }} 
                dy={10}
            />
            <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#6b7280', fontSize: 12 }} 
                tickFormatter={(value) => `$${value}`}
            />
            <Tooltip 
                cursor={{ fill: '#f9fafb' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            <Bar dataKey="Spent" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={30} />
            <Bar dataKey="Limit" fill="#e5e7eb" radius={[4, 4, 0, 0]} barSize={30} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default BudgetChart;
