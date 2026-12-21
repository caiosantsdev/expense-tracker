import { useState, useEffect, useCallback } from 'react';

interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  Alimentação: '#ef4444',
  Transporte: '#3b82f6',
  Moradia: '#10b981',
  Lazer: '#f59e0b',
  Saúde: '#8b5cf6',
  Educação: '#ec4899',
  Outros: '#6b7280',
};

const CATEGORIES = Object.keys(CATEGORY_COLORS);

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [date, setDate] = useState('');

  useEffect(() => {
    try {
      const stored = localStorage.getItem('expense_tracker_data');
      if (stored) {
        setExpenses(JSON.parse(stored));
      } else {
        const initial: Expense[] = [
          { id: '1', title: 'Supermercado', amount: 285.50, category: 'Alimentação', date: new Date().toISOString(), createdAt: new Date().toISOString() },
          { id: '2', title: 'Uber', amount: 32.90, category: 'Transporte', date: new Date().toISOString(), createdAt: new Date().toISOString() },
          { id: '3', title: 'Netflix', amount: 39.90, category: 'Lazer', date: new Date().toISOString(), createdAt: new Date().toISOString() },
        ];
        setExpenses(initial);
        localStorage.setItem('expense_tracker_data', JSON.stringify(initial));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const save = useCallback((updated: Expense[]) => {
    setExpenses(updated);
    try { localStorage.setItem('expense_tracker_data', JSON.stringify(updated)); } catch (e) { console.error(e); }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !amount || !date) return;
    const expense: Expense = {
      id: crypto.randomUUID(),
      title: title.trim(),
      amount: parseFloat(amount),
      category,
      date,
      createdAt: new Date().toISOString(),
    };
    save([expense, ...expenses]);
    setTitle('');
    setAmount('');
    setDate(new Date().toISOString().split('T')[0]);
  };

  const handleDelete = useCallback((id: string) => {
    save(expenses.filter((e) => e.id !== id));
  }, [expenses, save]);

  const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">$</div>
              <span className="font-bold text-xl tracking-tight">Expense Tracker</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Suas finanças, no controle</h1>
            <p className="text-gray-600 dark:text-gray-400">Acompanhe seus gastos por categoria</p>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle((e.target as HTMLInputElement).value)}
              placeholder="Título"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount((e.target as HTMLInputElement).value)}
              placeholder="Valor"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={category}
              onChange={(e) => setCategory((e.target as HTMLSelectElement).value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate((e.target as HTMLInputElement).value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              disabled={!title.trim() || !amount || !date}
            >
              Adicionar
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-6">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-4">Total gasto</h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">R$ {totalExpense.toFixed(2).replace('.', ',')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{expenses.length} despesa{expenses.length !== 1 ? 's' : ''} registrada{expenses.length !== 1 ? 's' : ''}</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-6">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-4">Despesas</h3>
              {expenses.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-center py-8">Nenhuma despesa ainda</p>
              ) : (
                <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                  {expenses.slice().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((e) => (
                    <li key={e.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                      <div className="flex-1 min-w-0">
                        <span className="block text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{e.title}</span>
                        <span className="block text-xs text-gray-500 dark:text-gray-400 mt-0.5">{e.category} • {new Date(e.date).toLocaleDateString('pt-BR')}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-right font-mono text-sm font-semibold text-gray-900 dark:text-gray-100">R$ {e.amount.toFixed(2).replace('.', ',')}</span>
                        <span
                          className="text-xs px-2 py-1 rounded-full text-white font-medium"
                          style={{ backgroundColor: CATEGORY_COLORS[e.category] as string }}
                        >
                          {e.category}
                        </span>
                        <button
                          onClick={() => handleDelete(e.id)}
                          className="p-2 text-gray-400 hover:text-red-500"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
