/* =========================================
   Savings Goal Calculator
   Features: Goal amount, monthly savings,
   interest rate, time to goal, progress
   ========================================= */
import { useState, useMemo } from 'react';
import { formatCurrency } from '../../utils/export';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { PiggyBank, Plus, Trash2, Target } from 'lucide-react';
import { uid } from '../../utils/export';

export default function SavingsGoal() {
  const [goals, setGoals] = useLocalStorage('savings-goals', []);
  const [form, setForm] = useState({ name: '', target: '', monthly: '', rate: 5, saved: 0 });

  const addGoal = () => {
    if (!form.name || !form.target || !form.monthly) return;
    setGoals(prev => [...prev, {
      id: uid(), name: form.name,
      target: parseFloat(form.target),
      monthly: parseFloat(form.monthly),
      rate: parseFloat(form.rate),
      saved: parseFloat(form.saved) || 0,
    }]);
    setForm({ name: '', target: '', monthly: '', rate: 5, saved: 0 });
  };

  const deleteGoal = (id) => setGoals(prev => prev.filter(g => g.id !== id));

  const updateSaved = (id, amount) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, saved: Math.max(0, g.saved + amount) } : g));
  };

  const calcMonths = (goal) => {
    const r = goal.rate / 12 / 100;
    const remaining = goal.target - goal.saved;
    if (remaining <= 0) return 0;
    if (r === 0) return Math.ceil(remaining / goal.monthly);
    return Math.ceil(Math.log((remaining * r / goal.monthly) + 1) / Math.log(1 + r));
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Savings Goal Calculator</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Track progress toward your financial goals</p>

      {/* Add goal */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.5rem' }}>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Goal Name</label>
            <input className="input-field" placeholder="e.g. New Car" value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
          </div>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Target Amount</label>
            <input className="input-field" type="number" placeholder="50000" value={form.target}
              onChange={e => setForm(f => ({ ...f, target: e.target.value }))} />
          </div>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Monthly Savings</label>
            <input className="input-field" type="number" placeholder="5000" value={form.monthly}
              onChange={e => setForm(f => ({ ...f, monthly: e.target.value }))} />
          </div>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Interest % p.a.</label>
            <input className="input-field" type="number" step="0.5" value={form.rate}
              onChange={e => setForm(f => ({ ...f, rate: e.target.value }))} />
          </div>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Already Saved</label>
            <input className="input-field" type="number" value={form.saved}
              onChange={e => setForm(f => ({ ...f, saved: e.target.value }))} />
          </div>
        </div>
        <button className="btn btn-primary" style={{ marginTop: '0.75rem' }} onClick={addGoal}>
          <Plus size={16} /> Add Goal
        </button>
      </div>

      {/* Goals */}
      {goals.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          <PiggyBank size={40} style={{ margin: '0 auto 0.75rem', display: 'block', opacity: 0.4 }} />
          <p>No goals yet. Start saving!</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
          {goals.map(goal => {
            const pct = Math.min((goal.saved / goal.target) * 100, 100);
            const months = calcMonths(goal);
            const years = Math.floor(months / 12);
            const remMonths = months % 12;
            return (
              <div key={goal.id} style={{
                background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                borderRadius: 14, padding: '1.25rem',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.75rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{goal.name}</h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {formatCurrency(goal.monthly)}/mo @ {goal.rate}% p.a.
                    </span>
                  </div>
                  <button onClick={() => deleteGoal(goal.id)} style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer' }}>
                    <Trash2 size={15} />
                  </button>
                </div>

                {/* Progress */}
                <div style={{ marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: 4 }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{formatCurrency(goal.saved)}</span>
                    <span style={{ fontWeight: 600 }}>{formatCurrency(goal.target)}</span>
                  </div>
                  <div className="progress-bar" style={{ height: 10 }}>
                    <div className="progress-fill" style={{ width: `${pct}%`, background: pct >= 100 ? 'var(--color-success)' : undefined }} />
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    {pct.toFixed(1)}% — {pct >= 100 ? '🎉 Goal reached!' : `${years > 0 ? years + 'y ' : ''}${remMonths}m remaining`}
                  </div>
                </div>

                {/* Quick add */}
                <div style={{ display: 'flex', gap: '0.375rem' }}>
                  {[100, 500, 1000].map(amt => (
                    <button key={amt} className="btn btn-secondary" style={{ fontSize: '0.7rem', flex: 1 }}
                      onClick={() => updateSaved(goal.id, amt)}>
                      +{formatCurrency(amt)}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
