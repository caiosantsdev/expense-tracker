import { useState, useEffect, useCallback } from 'react';

interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  createdAt: string;
}

const CATEGORY_CONFIG: Record<string, { color: string; icon: string; bg: string; glow: string }> = {
  Alimentação: { color: '#ef4444', icon: '🍽️', bg: 'bg-red-50', glow: 'shadow-[0_0_20px_rgba(239,68,68,0.25)]' },
  Transporte: { color: '#3b82f6', icon: '🚗', bg: 'bg-blue-50', glow: 'shadow-[0_0_20px_rgba(59,130,246,0.25)]' },
  Moradia: { color: '#10b981', icon: '🏠', bg: 'bg-emerald-50', glow: 'shadow-[0_0_20px_rgba(16,185,129,0.25)]' },
  Lazer: { color: '#f59e0b', icon: '🎬', bg: 'bg-amber-50', glow: 'shadow-[0_0_20px_rgba(245,158,11,0.25)]' },
  Saúde: { color: '#8b5cf6', icon: '💊', bg: 'bg-violet-50', glow: 'shadow-[0_0_20px_rgba(139,92,246,0.25)]' },
  Educação: { color: '#ec4899', icon: '📚', bg: 'bg-pink-50', glow: 'shadow-[0_0_20px_rgba(236,72,153,0.25)]' },
  Outros: { color: '#6b7280', icon: '📦', bg: 'bg-gray-50', glow: 'shadow-[0_0_20px_rgba(107,114,128,0.25)]' },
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

  // Agrupar por categoria para o gráfico de barras
  const categoryTotals = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {} as Record<string, number>);
  const maxTotal = Math.max(...Object.values(categoryTotals), 1);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-slate-100 to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 text-slate-900 dark:text-slate-100 selection:bg-blue-500 selection:text-white">
      {/* Navbar Glassmorphism */}
      <nav className="fixed top-0 w-full z-50 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-b border-white/50 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/40">
                $
              </div>
              <div>
                <span className="font-bold text-xl tracking-tight">Expense Tracker</span>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">Controle financeiro pessoal</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Online
              </span>
              <span className="px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 text-xs">
                Hoje, {new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
              </span>
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-36 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-semibold mb-6 border border-blue-100 dark:border-blue-800/50">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              Atualizado em tempo real
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-4 leading-tight">
              Finanças <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">sob controle</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
              Acompanhe cada real gasto, visualize por categoria e mantenha seu orçamento sempre em dia.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-3xl p-8 border border-white/60 dark:border-slate-700/60 shadow-xl shadow-blue-500/10 hover:shadow-blue-500/20 transition-shadow duration-300 group">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 text-xl group-hover:scale-110 transition-transform duration-300">
                  $
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total gasto</p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">R$ {totalExpense.toFixed(2).replace('.', ',')}</p>
                </div>
              </div>
            </div>
            <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-3xl p-8 border border-white/60 dark:border-slate-700/60 shadow-xl shadow-emerald-500/10 hover:shadow-emerald-500/20 transition-shadow duration-300 group">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 text-xl">
                  📊
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Despesas registradas</p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{expenses.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-3xl p-8 border border-white/60 dark:border-slate-700/60 shadow-xl shadow-purple-500/10 hover:shadow-purple-500/20 transition-shadow duration-300 group">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 text-xl">
                  🏷️
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Categorias usadas</p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{categoryCount}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Gráfico de Barras por Categoria */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-3xl p-8 border border-white/60 dark:border-slate-700/60 shadow-xl mb-14">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 text-xs">
                  📈
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Gastos por categoria</h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Distribuição dos seus gastos</p>
            </div>
            <div className="flex items-end gap-3 h-48">
              {Object.entries(categoryTotals).map(([cat, total]) => {
                const config = CATEGORY_CONFIG[cat];
                const percentage = (total / maxTotal) * 100;
                const totalPct = totalExpense > 0 ? ((total / totalExpense) * 100).toFixed(1) : '0';
                return (
                  <div key={cat} className="flex flex-col items-center gap-2 group relative">
                    <div
                      className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden"
                      style={{ height: '8px' }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-700 ease-out"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: config.color,
                          boxShadow: `0 0 15px ${config.color}40`,
                        }}
                      />
                    </div>
                    <span className="text-[10px] font-bold text-slate-900 dark:text-white">{total.toFixed(0)}</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">{totalPct}%</span>
                    <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: config.bg }}>
                      <span className="text-[10px]">{config.icon}</span>
                    </div>
                  </div>
                )}
              )}
              {Object.entries(categoryTotals).length === 0 && (
                <div className="flex items-center justify-center h-full text-slate-400 text-sm">
                  Sem dados para exibir
                </div>
              )}
            </div>
            <div className="mt-4 flex flex-wrap gap-4">
              {Object.entries(categoryTotals).map(([cat]) => (
                <div key={cat} className="flex items-center gap-2 cursor-default">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: CATEGORY_CONFIG[cat].color }}></span>
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{cat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Add Expense Form - Glassmorphism Card */}
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-3xl p-8 border border-white/70 dark:border-slate-700/70 shadow-2xl mb-14">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 text-lg">
                  +
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">Nova despesa</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Preencha os campos abaixo</p>
                </div>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-end">
              <div className="col-span-2 lg:col-span-2">
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">Título da despesa</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle((e.target as HTMLInputElement).value)}
                  placeholder="Ex: Supermercado"
                  className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all backdrop-blur-sm"
                />
              </div>
              <div className="col-span-1 lg:col-span-1">
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">Valor (R$)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount((e.target as HTMLInputElement).value)}
                  placeholder="0,00"
                  className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all backdrop-blur-sm"
                />
              </div>
              <div className="col-span-1 lg:col-span-1">
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">Categoria</label>
                <select
                  value={category}
                  onChange={(e) => setCategory((e.target as HTMLSelectElement).value)}
                  className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all backdrop-blur-sm"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {ICONS[cat]} {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-span-1 lg:col-span-1">
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">Data</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate((e.target as HTMLInputElement).value)}
                  className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all backdrop-blur-sm"
                />
              </div>
              <button
                type="submit"
                className="col-span-2 lg:col-span-1 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-2xl font-semibold transition-all focus:ring-2 focus:ring-blue-500/40 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/25 active:scale-95"
                disabled={!title.trim() || !amount || !date}
              >
                Adicionar despesa
              </button>
            </form>
          </div>

          {/* Expenses List */}
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-3xl p-0 border border-white/70 dark:border-slate-700/70 shadow-2xl overflow-hidden">
            <div className="p-7 border-b border-white/60 dark:border-slate-800/70 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 text-xs">
                  📋
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">Suas despesas</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Últimas transações</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full">{sortedExpenses.length} item{sortedExpenses.length !== 1 ? 's' : ''}</span>
            </div>

            {sortedExpenses.length === 0 ? (
              <div className="p-14 text-center">
                <div className="w-24 h-24 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-6">
                  <span className="text-5xl">📭</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Tudo em ordem!</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs mx-auto leading-relaxed">
                  Não há despesas cadastradas ainda. Adicione a primeira acima para começar a controlar seu orçamento.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-white/60 dark:divide-slate-800/70">
                {sortedExpenses.map((e) => {
                  const cat = CATEGORY_CONFIG[e.category];
                  return (
                    <li key={e.id} className="px-7 py-5 flex items-center justify-between group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: cat.bg }}>
                          <span className="text-lg">{cat.icon}</span>
                        </div>
                        <div>
                          <span className="block text-sm font-semibold text-slate-900 dark:text-white truncate">{e.title}</span>
                          <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {e.category} • {new Date(e.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span
                          className="text-[10px] font-bold uppercase tracking-tighter px-2.5 py-1 rounded-full text-white font-medium shadow-sm"
                          style={{ backgroundColor: cat.color }}
                        >
                          {e.category}
                        </span>
                        <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                          R$ {e.amount.toFixed(2).replace('.', ',')}
                        </span>
                        <button
                          onClick={() => handleDelete(e.id)}
                          className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-red-50 dark:group-hover:bg-red-500 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </li>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/60 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
            <span>© {new Date().getFullYear()} Caio Santos - Expense Tracker</span>
          </div>
          <div className="flex gap-5 mt-4 md:mt-0">
            <span className="flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-slate-500"></span>
              React 19
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-slate-500"></span>
              TypeScript
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-slate-500"></span>
              Tailwind CSS
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-slate-500"></span>
              localStorage
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
