/* =========================================
   Bill Splitter — Split bills among friends
   Features: Add people, items, tip calc,
   per-person breakdown
   ========================================= */
import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { formatCurrency, uid } from '../../utils/export';
import { Plus, Trash2, Users, Split } from 'lucide-react';

export default function BillSplitter() {
  const [bill, setBill] = useLocalStorage('bill-splitter', {
    total: 0,
    tipPercent: 15,
    people: ['Person 1', 'Person 2'],
    items: [],
    splitType: 'equal',
  });

  const updateBill = (updates) => setBill(prev => ({ ...prev, ...updates }));

  const addPerson = () => {
    const name = prompt('Person name:') || `Person ${bill.people.length + 1}`;
    updateBill({ people: [...bill.people, name] });
  };

  const removePerson = (i) => {
    updateBill({ people: bill.people.filter((_, idx) => idx !== i) });
  };

  const addItem = () => {
    updateBill({
      items: [...bill.items, { id: uid(), name: '', amount: 0, assignedTo: [] }],
    });
  };

  const updateItem = (id, updates) => {
    updateBill({
      items: bill.items.map(item => item.id === id ? { ...item, ...updates } : item),
    });
  };

  const removeItem = (id) => {
    updateBill({ items: bill.items.filter(i => i.id !== id) });
  };

  const tipAmount = bill.total * (bill.tipPercent / 100);
  const grandTotal = bill.total + tipAmount;
  const perPerson = bill.people.length > 0 ? grandTotal / bill.people.length : 0;

  // Item-based splitting
  const perPersonItemized = bill.people.map((person, i) => {
    const itemTotal = bill.items
      .filter(item => item.assignedTo.includes(i))
      .reduce((sum, item) => {
        const share = item.assignedTo.length > 0 ? item.amount / item.assignedTo.length : 0;
        return sum + share;
      }, 0);
    const tipShare = bill.total > 0 ? (itemTotal / bill.total) * tipAmount : 0;
    return { name: person, amount: itemTotal + tipShare };
  });

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Bill Splitter</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Split bills among friends</p>

      {/* Bill total + tip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', borderRadius: 16, padding: '1.25rem', color: 'white' }}>
          <label style={{ fontSize: '0.75rem', opacity: 0.8 }}>Bill Total</label>
          <input type="number" value={bill.total} onChange={e => updateBill({ total: parseFloat(e.target.value) || 0 })}
            style={{ width: '100%', background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: 10, padding: '0.625rem', color: 'white', fontSize: '1.5rem', fontWeight: 700, marginTop: 4 }} />
        </div>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 16, padding: '1.25rem' }}>
          <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Tip: {bill.tipPercent}%</label>
          <input type="range" min="0" max="30" value={bill.tipPercent}
            onChange={e => updateBill({ tipPercent: parseInt(e.target.value) })}
            style={{ width: '100%', marginTop: 8 }} />
          <div style={{ display: 'flex', gap: '0.375rem', marginTop: 8 }}>
            {[0, 10, 15, 20, 25].map(t => (
              <button key={t} className={`btn ${bill.tipPercent === t ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => updateBill({ tipPercent: t })} style={{ flex: 1, fontSize: '0.7rem', padding: '0.25rem' }}>
                {t}%
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Result card */}
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14,
        padding: '1.25rem', marginBottom: '1.5rem', textAlign: 'center',
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Subtotal</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>{formatCurrency(bill.total)}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Tip</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f59e0b' }}>{formatCurrency(tipAmount)}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Grand Total</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#6366f1' }}>{formatCurrency(grandTotal)}</div>
          </div>
        </div>
        <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'var(--bg-secondary)', borderRadius: 10 }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Each person pays (equal split)</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#10b981' }}>{formatCurrency(perPerson)}</div>
        </div>
      </div>

      {/* People */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users size={16} /> People ({bill.people.length})
          </h3>
          <button className="btn btn-secondary" onClick={addPerson} style={{ fontSize: '0.75rem' }}>
            <Plus size={14} /> Add
          </button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {bill.people.map((p, i) => (
            <span key={i} style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.375rem',
              padding: '0.375rem 0.75rem', borderRadius: 20,
              background: 'var(--bg-secondary)', fontSize: '0.8rem',
            }}>
              {p}
              <button onClick={() => removePerson(i)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '0.9rem' }}>×</button>
            </span>
          ))}
        </div>
      </div>

      {/* Per-person breakdown for equal split */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
        <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.75rem' }}>Per Person Breakdown</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
          {bill.people.map((p, i) => (
            <div key={i} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '0.5rem 0.75rem', borderRadius: 10, background: 'var(--bg-secondary)',
            }}>
              <span style={{ fontSize: '0.85rem' }}>{p}</span>
              <span style={{ fontWeight: 700, color: '#10b981', fontSize: '0.9rem' }}>{formatCurrency(perPerson)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
