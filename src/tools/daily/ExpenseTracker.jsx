/* =========================================
   Expense Tracker — Track spending with charts
   Features: Add/delete expenses, category pie chart,
   monthly bar chart, CSV export, localStorage
   ========================================= */
import { useState, useMemo } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { uid, formatCurrency, exportCSV } from '../../utils/export';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Plus, Trash2, Download, TrendingDown } from 'lucide-react';

const CATEGORIES = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Education', 'Other'];
const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#3b82f6', '#8b5cf6', '#64748b'];

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useLocalStorage('expenses', []);
  const [form, setForm] = useState({ amount: '', category: 'Food', note: '', date: new Date().toISOString().split('T')[0] });

  const addExpense = () => {
    if (!form.amount || isNaN(form.amount)) return;
    setExpenses(prev => [...prev, { ...form, id: uid(), amount: parseFloat(form.amount) }]);
    setForm(f => ({ ...f, amount: '', note: '' }));
  };

  const deleteExpense = (id) => setExpenses(prev => prev.filter(e => e.id !== id));

  // Pie chart data: spending by category
  const pieData = useMemo(() => {
    const map = {};
    expenses.forEach(e => { map[e.category] = (map[e.category] || 0) + e.amount; });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [expenses]);

  // Bar chart data: last 7 days
  const barData = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      const label = d.toLocaleDateString('en', { weekday: 'short' });
      const total = expenses.filter(e => e.date === key).reduce((s, e) => s + e.amount, 0);
      days.push({ day: label, amount: total });
    }
    return days;
  }, [expenses]);

  const total = expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Expense Tracker</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Track your daily spending</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-secondary" onClick={() => exportCSV(expenses, 'expenses.csv')}>
            <Download size={15} /> Export
          </button>
        </div>
      </div>

      {/* Summary Card */}
      <div style={{
        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        borderRadius: 16, padding: '1.25rem', color: 'white', marginBottom: '1.5rem',
      }}>
        <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>Total Spent</div>
        <div style={{ fontSize: '2rem', fontWeight: 800 }}>{formatCurrency(total)}</div>
        <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>{expenses.length} transactions</div>
      </div>

      {/* Add Expense Form */}
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border-color)',
        borderRadius: 14, padding: '1rem', marginBottom: '1.5rem',
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem' }}>
          <input className="input-field" type="number" placeholder="Amount" value={form.amount}
            onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} />
          <select className="input-field" value={form.category}
            onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <input className="input-field" type="date" value={form.date}
            onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
          <input className="input-field" placeholder="Note (optional)" value={form.note}
            onChange={e => setForm(f => ({ ...f, note: e.target.value }))} />
        </div>
        <button className="btn btn-primary" style={{ marginTop: '0.75rem' }} onClick={addExpense}>
          <Plus size={16} /> Add Expense
        </button>
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {/* Pie Chart */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>By Category</h3>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} dataKey="value" cx="50%" cy="50%" outerRadius={75} innerRadius={40}>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 8, fontSize: '0.8rem' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>No data yet</p>}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
            {pieData.map((d, i) => (
              <span key={d.name} style={{ fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-secondary)' }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: COLORS[i % COLORS.length] }} />
                {d.name}
              </span>
            ))}
          </div>
        </div>

        {/* Bar Chart */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>Last 7 Days</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData}>
              <XAxis dataKey="day" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} width={40} />
              <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 8, fontSize: '0.8rem' }} />
              <Bar dataKey="amount" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Expense List */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
        <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.75rem' }}>Recent Expenses</h3>
        {expenses.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '1.5rem', fontSize: '0.85rem' }}>
            <TrendingDown size={24} style={{ margin: '0 auto 0.5rem', display: 'block', opacity: 0.5 }} />
            No expenses yet. Start tracking!
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: 350, overflowY: 'auto' }}>
            {[...expenses].reverse().map(e => (
              <div key={e.id} style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                padding: '0.625rem 0.75rem', borderRadius: 10,
                background: 'var(--bg-secondary)', fontSize: '0.85rem',
              }}>
                <span className="badge" style={{ background: COLORS[CATEGORIES.indexOf(e.category)] + '22', color: COLORS[CATEGORIES.indexOf(e.category)] }}>
                  {e.category}
                </span>
                <span style={{ flex: 1, color: 'var(--text-secondary)' }}>{e.note || '—'}</span>
                <span style={{ fontWeight: 600 }}>{formatCurrency(e.amount)}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{e.date}</span>
                <button onClick={() => deleteExpense(e.id)} style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer' }}>
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
