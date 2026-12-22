tsx
import { useState } from 'react';

interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
}

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const addExpense = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <nav className="fixed top-0 w-full bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">$</div>
            <span className="font-bold text-xl tracking-tight">Expense Tracker</span>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">
            Expense Tracker
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total gasto</p>
              <div className="text-3xl font-bold text-slate-900 dark:text-white">R$ 0,00</div>
              </div>
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Despesas</p>
              <div className="text-3xl font-bold text-slate-900 dark:text-white">0</div>
              </div>
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Categorias</p>
              <div className="text-3xl font-bold text-slate-900 dark:text-white">0</div>
              </div>
            </div>

            <form onSubmit={addExpense} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Titulo da despesa"
                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Valor"
                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
              />
              <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                Adicionar
              </button>
            </form>

            <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl shadow-sm">
              <div className="p-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Minhas despesas</h3>
                <ul className="divide-y divide-gray-200 dark:divide-slate-700">
                  {expenses.length === 0 ? (
                    <li className="p-4 text-center text-slate-500 dark:text-slate-400">Nenhuma despesa cadastrada</li>
                  ) : (
                    expenses.map((e) => (
                      <li key={e.id} className="p-4 flex items-center justify-between border-b border-gray-100 dark:border-slate-800 last:border-0">
                        <div>
                          <span className="font-medium text-slate-900 dark:text-white">{e.title}</span>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{e.category}</p>
                        </div>
                        <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">R$ {e.amount.toFixed(2).replace('.', ',')}</span>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}