/* =========================================
   Grocery List — With price estimation
   Features: Add items with qty & price,
   check off items, total estimation
   ========================================= */
import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { uid, formatCurrency } from '../../utils/export';
import { Plus, Trash2, ShoppingCart, Check } from 'lucide-react';

export default function GroceryList() {
  const [lists, setLists] = useLocalStorage('grocery-lists', [{ id: uid(), name: 'My Grocery List', items: [] }]);
  const [activeList, setActiveList] = useState(0);
  const [form, setForm] = useState({ name: '', qty: 1, price: '' });

  const list = lists[activeList] || lists[0];
  const items = list?.items || [];
  const total = items.reduce((s, i) => s + (i.price * i.qty), 0);
  const checkedTotal = items.filter(i => i.checked).reduce((s, i) => s + (i.price * i.qty), 0);

  const addItem = () => {
    if (!form.name) return;
    const updated = [...lists];
    updated[activeList].items.push({
      id: uid(), name: form.name, qty: parseInt(form.qty) || 1,
      price: parseFloat(form.price) || 0, checked: false,
    });
    setLists(updated);
    setForm({ name: '', qty: 1, price: '' });
  };

  const toggleItem = (itemId) => {
    const updated = [...lists];
    const item = updated[activeList].items.find(i => i.id === itemId);
    if (item) item.checked = !item.checked;
    setLists(updated);
  };

  const deleteItem = (itemId) => {
    const updated = [...lists];
    updated[activeList].items = updated[activeList].items.filter(i => i.id !== itemId);
    setLists(updated);
  };

  const addList = () => {
    const name = prompt('List name:') || 'New List';
    setLists(prev => [...prev, { id: uid(), name, items: [] }]);
    setActiveList(lists.length);
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Grocery List</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Plan groceries with price estimation</p>

      {/* List tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        {lists.map((l, i) => (
          <button key={l.id} className={`btn ${i === activeList ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveList(i)} style={{ fontSize: '0.8rem' }}>
            {l.name}
          </button>
        ))}
        <button className="btn btn-secondary" onClick={addList} style={{ fontSize: '0.8rem' }}>+ New List</button>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Estimated Total</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#6366f1' }}>{formatCurrency(total)}</div>
        </div>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>In Cart</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#10b981' }}>{formatCurrency(checkedTotal)}</div>
        </div>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Items</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{items.filter(i => i.checked).length}/{items.length}</div>
        </div>
      </div>

      {/* Add item */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', marginBottom: '1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: '0.5rem', alignItems: 'end' }}>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: 2 }}>Item</label>
            <input className="input-field" placeholder="e.g. Milk" value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && addItem()} />
          </div>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: 2 }}>Qty</label>
            <input className="input-field" type="number" min="1" value={form.qty}
              onChange={e => setForm(f => ({ ...f, qty: e.target.value }))} />
          </div>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: 2 }}>Price</label>
            <input className="input-field" type="number" placeholder="0.00" value={form.price}
              onChange={e => setForm(f => ({ ...f, price: e.target.value }))} />
          </div>
          <button className="btn btn-primary" onClick={addItem}><Plus size={16} /></button>
        </div>
      </div>

      {/* Items list */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
        {items.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem', fontSize: '0.85rem' }}>
            <ShoppingCart size={24} style={{ margin: '0 auto 0.5rem', display: 'block', opacity: 0.5 }} />
            Your list is empty
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
            {items.map(item => (
              <div key={item.id} style={{
                display: 'flex', alignItems: 'center', gap: '0.625rem',
                padding: '0.5rem 0.75rem', borderRadius: 10,
                background: 'var(--bg-secondary)',
                opacity: item.checked ? 0.6 : 1,
                transition: 'opacity 0.2s',
              }}>
                <button onClick={() => toggleItem(item.id)} style={{
                  width: 22, height: 22, borderRadius: 6, border: `2px solid ${item.checked ? 'var(--color-success)' : 'var(--border-color)'}`,
                  background: item.checked ? 'var(--color-success)' : 'transparent',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  {item.checked && <Check size={12} color="white" />}
                </button>
                <span style={{ flex: 1, textDecoration: item.checked ? 'line-through' : 'none', fontSize: '0.85rem' }}>{item.name}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>×{item.qty}</span>
                <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{formatCurrency(item.price * item.qty)}</span>
                <button onClick={() => deleteItem(item.id)} style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer' }}>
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
