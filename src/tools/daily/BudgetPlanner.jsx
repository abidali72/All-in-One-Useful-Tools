/* =========================================
   Budget Planner — Monthly budget by category
   Features: Set income, allocate budgets,
   track spending vs budget with progress bars
   ========================================= */
import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { formatCurrency } from '../../utils/export';
import { DollarSign, AlertTriangle } from 'lucide-react';

const DEFAULT_CATS = [
  { name: 'Housing', budget: 0, spent: 0 },
  { name: 'Food', budget: 0, spent: 0 },
  { name: 'Transport', budget: 0, spent: 0 },
  { name: 'Utilities', budget: 0, spent: 0 },
  { name: 'Entertainment', budget: 0, spent: 0 },
  { name: 'Savings', budget: 0, spent: 0 },
  { name: 'Other', budget: 0, spent: 0 },
];

export default function BudgetPlanner() {
  const [income, setIncome] = useLocalStorage('budget-income', 0);
  const [categories, setCategories] = useLocalStorage('budget-categories', DEFAULT_CATS);
  const [editIncome, setEditIncome] = useState(false);

  const totalBudget = categories.reduce((s, c) => s + c.budget, 0);
  const totalSpent = categories.reduce((s, c) => s + c.spent, 0);
  const remaining = income - totalBudget;

  const updateCat = (index, field, value) => {
    setCategories(prev => prev.map((c, i) => i === index ? { ...c, [field]: parseFloat(value) || 0 } : c));
  };

  const addCategory = () => {
    const name = prompt('Category name:');
    if (name) setCategories(prev => [...prev, { name, budget: 0, spent: 0 }]);
  };

  const removeCategory = (index) => {
    setCategories(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Monthly Budget Planner</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Allocate your income across categories</p>

      {/* Income */}
      <div style={{
        background: 'linear-gradient(135deg, #10b981, #059669)',
        borderRadius: 16, padding: '1.25rem', color: 'white', marginBottom: '1.5rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>Monthly Income</div>
          {editIncome ? (
            <input type="number" value={income} onChange={e => setIncome(parseFloat(e.target.value) || 0)}
              onBlur={() => setEditIncome(false)} autoFocus
              style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', fontSize: '1.5rem', fontWeight: 800, width: 200, borderRadius: 8, padding: '0.25rem 0.5rem' }}
            />
          ) : (
            <div style={{ fontSize: '2rem', fontWeight: 800, cursor: 'pointer' }} onClick={() => setEditIncome(true)}>
              {formatCurrency(income)}
            </div>
          )}
        </div>
        <DollarSign size={32} style={{ opacity: 0.4 }} />
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem', marginBottom: '1.5rem' }}>
        {[
          { label: 'Allocated', value: totalBudget, color: '#6366f1' },
          { label: 'Spent', value: totalSpent, color: '#f59e0b' },
          { label: 'Remaining', value: remaining, color: remaining >= 0 ? '#10b981' : '#ef4444' },
        ].map(s => (
          <div key={s.label} style={{
            background: 'var(--bg-card)', border: '1px solid var(--border-color)',
            borderRadius: 14, padding: '1rem', textAlign: 'center',
          }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{s.label}</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: s.color }}>{formatCurrency(s.value)}</div>
          </div>
        ))}
      </div>

      {remaining < 0 && (
        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 12, padding: '0.75rem 1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#dc2626', fontSize: '0.85rem' }}>
          <AlertTriangle size={16} /> You've allocated {formatCurrency(Math.abs(remaining))} more than your income!
        </div>
      )}

      {/* Category budgets */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 600 }}>Budget Categories</h3>
          <button className="btn btn-secondary" onClick={addCategory} style={{ fontSize: '0.75rem' }}>+ Add Category</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {categories.map((cat, i) => {
            const pct = cat.budget > 0 ? Math.min((cat.spent / cat.budget) * 100, 100) : 0;
            const over = cat.spent > cat.budget && cat.budget > 0;
            return (
              <div key={i} style={{
                background: 'var(--bg-secondary)', borderRadius: 12, padding: '0.75rem',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.85rem', flex: 1, minWidth: 80 }}>{cat.name}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Budget:</span>
                    <input type="number" value={cat.budget} onChange={e => updateCat(i, 'budget', e.target.value)}
                      style={{ width: 80, background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 6, padding: '0.25rem 0.5rem', color: 'var(--text-primary)', fontSize: '0.8rem' }} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Spent:</span>
                    <input type="number" value={cat.spent} onChange={e => updateCat(i, 'spent', e.target.value)}
                      style={{ width: 80, background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 6, padding: '0.25rem 0.5rem', color: 'var(--text-primary)', fontSize: '0.8rem' }} />
                  </div>
                  <button onClick={() => removeCategory(i)} style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer', fontSize: '0.8rem' }}>✕</button>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{
                    width: `${pct}%`,
                    background: over ? 'var(--color-danger)' : undefined,
                  }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.25rem', fontSize: '0.7rem', color: over ? 'var(--color-danger)' : 'var(--text-muted)' }}>
                  <span>{formatCurrency(cat.spent)} / {formatCurrency(cat.budget)}</span>
                  <span>{pct.toFixed(0)}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
