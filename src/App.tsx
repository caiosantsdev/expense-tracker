tsx
import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <nav className="fixed top-0 w-full bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">$</div>
            <span className="font-bold text-xl tracking-tight">Expense Tracker</span>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Expense Tracker</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">Controle financeiro pessoal</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total gasto</div>
              <div className="text-3xl font-bold text-slate-900 dark:text-white">R$ 0,00</div>
            </div>
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Despesas</div>
              <div className="text-3xl font-bold text-slate-900 dark:text-white">0</div>
            </div>
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Categorias</div>
              <div className="text-3xl font-bold text-slate-900 dark:text-white">0</div>
            </div>
          </div>

          <form className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl shadow-sm p-8 mb-8">
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Titulo da despesa</label>
            <input type="text" placeholder="Ex: Supermercado" className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500" />
            <input type="number" placeholder="Valor" className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500" />
            <button type="submit" className="px-4 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold">Adicionar</button>
          </form>

          <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl shadow-sm p-6">
            <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Minhas despesas</h3>
            <div className="p-4 text-center text-slate-500 dark:text-slate-400">Nenhuma despesa cadastrada</div>
          </div>
        </div>
      </div>

      <footer className="border-t border-white/60 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 py-10 px-4 text-xs text-slate-500 dark:text-slate-400 text-center">
        © 2026 Caio Santos - Expense Tracker
      </footer>
    </div>
  );
}