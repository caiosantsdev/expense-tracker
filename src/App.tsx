import { useState, useEffect, useCallback } from 'react';

interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  createdAt: string;
}

const CATEGORY_CONFIG: Record<string, { color: string; icon: string; bg: string }> = {
  Alimentação: { color: '#ef4444', icon: '🍽️', bg: 'bg-red-50' },
  Transporte: { color: '#3b82f6', icon: '🚗', bg: 'bg-blue-50' },
  Moradia: { color: '#10b981', icon: '🏠', bg: 'bg-emerald-50' },
  Lazer: { color: '#f59e0b', icon: '🎬', bg: 'bg-amber-50' },
  Saúde: { color: '#8b5cf6', icon: '💊', bg: 'bg-violet-50' },
  Educação: { color: '#ec4899', icon: '📚', bg: 'bg-pink-50' },
  Outros: { color: '#6b7280', icon: '📦', bg: 'bg-gray-50' },
};

const CATEGORIES = Object.keys(CATEGORY_CONFIG);

const ICONS: Record<string, string> = {
  Alimentação: '🍽️',
  Transporte: '🚗',
  Moradia: '🏠',
  Lazer: '🎬',
  Saúde: '💊',
  Educação: '📚',
  Outros: '📦',
};

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [showEmpty, setShowEmpty] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('expense_tracker_data');
      if (stored) {
        setExpenses(JSON.parse(stored));
      } else {
        const initial: Expense[] = [
          {
            id: crypto.randomUUID(),
            title: 'Supermercado',
            amount: 285.50,
            category: 'Alimentação',
            date: new Date(Date.now() - 86400000).toISOString(),
            createdAt: new Date(Date.now() - 86400000).toISOString(),
          },
          {
            id: crypto.randomUUID(),
            title: 'Uber - Trabalho',
            amount: 32.90,
            category: 'Transporte',
            date: new Date(Date.now() - 172800000).toISOString(),
            createdAt: new Date(Date.now() - 172800000).toISOString(),
          },
          {
            id: crypto.randomUUID(),
            title: 'Netflix',
            amount: 39.90,
            category: 'Lazer',
            date: new Date(Date.now() - 259200000).toISOString(),
            createdAt: new Date(Date.now() - 259200000).toISOString(),
          },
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
    try {
      localStorage.setItem('expense_tracker_data', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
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
  const categoryCount = new Set(expenses.map((e) => e.category)).size;

  const sortedExpenses = expenses.slice().sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-gray-100 to-gray-200 dark:from-gray-950 dark:via-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100 selection:bg-blue-500 selection:text-white">
      {/* Navbar Glassmorphism */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md border-b border-white/50 dark:border-white/10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/30">
                $
              </div>
              <span className="font-bold text-xl tracking-tight">Expense Tracker</span>
            </div>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-400">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Online
              </span>
              <span>Controle financeiro</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-semibold mb-6 border border-blue-100 dark:border-blue-800/50">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              Controle financeiro pessoal
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
              Finanças <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">no controle</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-md mx-auto">
              Acompanhe seus gastos por categoria e veja onde seu dinheiro está indo em tempo real.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total gasto</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">R$ {totalExpense.toFixed(2).replace('.', ',')}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  $ 💰
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Despesas registradas</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{expenses.length}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-green-50 dark:bg-green-900/20 flex items-center justify-center text-green-600 dark:text-green-400">
                  📊
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Categorias usadas</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{categoryCount}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600 dark:text-purple-400">
                  🏷️
                </div>
              </div>
            </div>
          </div>

          {/* Add Expense Form */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 shadow-lg mb-12">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <span className="w-5 h-5 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 text-xs">
                +
              </span>
              Nova despesa
            </h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
              <div className="col-span-2 lg:col-span-2">
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Título da despesa</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle((e.target as HTMLInputElement).value)}
                  placeholder="Ex: Supermercado"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              <div className="col-span-1 lg:col-span-1">
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Valor (R$)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount((e.target as HTMLInputElement).value)}
                  placeholder="0,00"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              <div className="col-span-1 lg:col-span-1">
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Categoria</label>
                <select
                  value={category}
                  onChange={(e) => setCategory((e.target as HTMLSelectElement).value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {ICONS[cat]} {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-span-1 lg:col-span-1">
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Data</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate((e.target as HTMLInputElement).value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              <button
                type="submit"
                className="col-span-2 lg:col-span-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-medium transition-all focus:ring-2 focus:ring-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/20"
                disabled={!title.trim() || !amount || !date}
              >
                Adicionar despesa
              </button>
            </form>
          </div>

          {/* Expenses List */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-0 border border-gray-200 dark:border-gray-700 shadow-lg overflow-hidden">
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 text-xs">
                  📋
                </div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Suas despesas</h3>
              </div>
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                {sortedExpenses.length} item{sortedExpenses.length !== 1 ? 's' : ''}
              </span>
            </div>

            {sortedExpenses.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">📭</span>
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Nenhuma despesa ainda</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xs mx-auto">
                  Adicione sua primeira despesa acima para começar a controlar seus gastos.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                {sortedExpenses.map((e) => {
                  const cat = CATEGORY_CONFIG[e.category];
                  return (
                    <li key={e.id} className="px-6 py-4 flex items-center justify-between group hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: cat.bg }}>
                          <span className="text-sm">{cat.icon}</span>
                        </div>
                        <div>
                          <span className="block text-sm font-medium text-gray-900 dark:text-white truncate">{e.title}</span>
                          <span className="block text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                            {e.category} • {new Date(e.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className="text-xs px-2 py-1 rounded-full text-white font-medium shadow-sm"
                          style={{ backgroundColor: cat.color }}
                        >
                          {e.category}
                        </span>
                        <span className="font-mono text-sm font-semibold text-gray-900 dark:text-white">
                          R$ {e.amount.toFixed(2).replace('.', ',')}
                        </span>
                        <button
                          onClick={() => handleDelete(e.id)}
                          className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 hover:bg-red-50 dark:hover:bg-red-500 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/50 dark:border-white/10 bg-white/50 dark:bg-gray-900/50 py-8 px-4 mt-12">
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 dark:text-gray-400">
          <div>© {new Date().getFullYear()} Caio Santos - Expense Tracker</div>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span>React 19</span>
            <span>TypeScript</span>
            <span>Tailwind CSS</span>
            <span>localStorage</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
