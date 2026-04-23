/* =========================================
   Profit & Loss Calculator
   Features: Revenue, COGS, expenses,
   gross/net profit, monthly P&L
   ========================================= */
import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { formatCurrency, exportCSV, uid } from '../../utils/export';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Plus, Trash2, Download, TrendingUp, TrendingDown } from 'lucide-react';

export default function ProfitLoss() {
  const [entries, setEntries] = useLocalStorage('pnl-entries', []);
  const [form, setForm] = useState({ month: new Date().toISOString().slice(0, 7), revenue: '', cogs: '', opex: '' });

  const addEntry = () => {
    if (!form.revenue) return;
    const revenue = parseFloat(form.revenue) || 0;
    const cogs = parseFloat(form.cogs) || 0;
    const opex = parseFloat(form.opex) || 0;
    setEntries(prev => [...prev, {
      id: uid(), month: form.month, revenue, cogs, opex,
      grossProfit: revenue - cogs,
      netProfit: revenue - cogs - opex,
    }]);
    setForm({ month: form.month, revenue: '', cogs: '', opex: '' });
  };

  const deleteEntry = (id) => setEntries(prev => prev.filter(e => e.id !== id));

  const totals = entries.reduce((acc, e) => ({
    revenue: acc.revenue + e.revenue,
    cogs: acc.cogs + e.cogs,
    opex: acc.opex + e.opex,
    grossProfit: acc.grossProfit + e.grossProfit,
    netProfit: acc.netProfit + e.netProfit,
  }), { revenue: 0, cogs: 0, opex: 0, grossProfit: 0, netProfit: 0 });

  const chartData = [...entries].sort((a, b) => a.month.localeCompare(b.month)).map(e => ({
    month: e.month,
    Revenue: e.revenue,
    'Net Profit': e.netProfit,
  }));

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Profit & Loss</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Track business profitability</p>
        </div>
        <button className="btn btn-secondary" onClick={() => exportCSV(entries, 'profit-loss.csv')}>
          <Download size={15} /> Export
        </button>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem', marginBottom: '1.5rem' }}>
        {[
          { label: 'Revenue', value: totals.revenue, color: '#6366f1', icon: TrendingUp },
          { label: 'COGS', value: totals.cogs, color: '#f59e0b' },
          { label: 'Expenses', value: totals.opex, color: '#ef4444' },
          { label: 'Gross Profit', value: totals.grossProfit, color: totals.grossProfit >= 0 ? '#10b981' : '#ef4444' },
          { label: 'Net Profit', value: totals.netProfit, color: totals.netProfit >= 0 ? '#10b981' : '#ef4444' },
        ].map(s => (
          <div key={s.label} style={{
            background: 'var(--bg-card)', border: '1px solid var(--border-color)',
            borderRadius: 14, padding: '1rem', textAlign: 'center',
          }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 2 }}>{s.label}</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: s.color }}>{formatCurrency(s.value)}</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      {chartData.length > 0 && (
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.75rem' }}>Revenue vs Net Profit</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData}>
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} width={50} />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 8, fontSize: '0.8rem' }} />
              <Legend wrapperStyle={{ fontSize: '0.75rem' }} />
              <Bar dataKey="Revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Net Profit" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Add entry */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', marginBottom: '1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.5rem' }}>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Month</label>
            <input className="input-field" type="month" value={form.month}
              onChange={e => setForm(f => ({ ...f, month: e.target.value }))} />
          </div>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Revenue</label>
            <input className="input-field" type="number" placeholder="0" value={form.revenue}
              onChange={e => setForm(f => ({ ...f, revenue: e.target.value }))} />
          </div>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>COGS</label>
            <input className="input-field" type="number" placeholder="0" value={form.cogs}
              onChange={e => setForm(f => ({ ...f, cogs: e.target.value }))} />
          </div>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Op. Expenses</label>
            <input className="input-field" type="number" placeholder="0" value={form.opex}
              onChange={e => setForm(f => ({ ...f, opex: e.target.value }))} />
          </div>
        </div>
        <button className="btn btn-primary" style={{ marginTop: '0.75rem' }} onClick={addEntry}>
          <Plus size={16} /> Add Entry
        </button>
      </div>

      {/* Entries table */}
      {entries.length > 0 && (
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                {['Month', 'Revenue', 'COGS', 'Expenses', 'Gross Profit', 'Net Profit', ''].map(h => (
                  <th key={h} style={{ padding: '0.5rem', textAlign: 'right', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.75rem' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {entries.map(e => (
                <tr key={e.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '0.375rem 0.5rem', textAlign: 'right' }}>{e.month}</td>
                  <td style={{ padding: '0.375rem 0.5rem', textAlign: 'right' }}>{formatCurrency(e.revenue)}</td>
                  <td style={{ padding: '0.375rem 0.5rem', textAlign: 'right' }}>{formatCurrency(e.cogs)}</td>
                  <td style={{ padding: '0.375rem 0.5rem', textAlign: 'right' }}>{formatCurrency(e.opex)}</td>
                  <td style={{ padding: '0.375rem 0.5rem', textAlign: 'right', color: e.grossProfit >= 0 ? '#10b981' : '#ef4444' }}>{formatCurrency(e.grossProfit)}</td>
                  <td style={{ padding: '0.375rem 0.5rem', textAlign: 'right', fontWeight: 600, color: e.netProfit >= 0 ? '#10b981' : '#ef4444' }}>{formatCurrency(e.netProfit)}</td>
                  <td style={{ padding: '0.375rem 0.5rem' }}>
                    <button onClick={() => deleteEntry(e.id)} style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer' }}><Trash2 size={13} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
