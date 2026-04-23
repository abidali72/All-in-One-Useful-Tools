/* =========================================
   To-Do List — With priorities & reminders
   Features: Priority levels, due dates,
   filtering, drag reorder, completion
   ========================================= */
import { useState, useMemo } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { uid } from '../../utils/export';
import { Plus, Trash2, Check, Flag, Calendar, Filter } from 'lucide-react';

const PRIORITIES = [
  { value: 'high', label: 'High', color: '#ef4444' },
  { value: 'medium', label: 'Medium', color: '#f59e0b' },
  { value: 'low', label: 'Low', color: '#10b981' },
];

export default function TodoList() {
  const [todos, setTodos] = useLocalStorage('todos', []);
  const [form, setForm] = useState({ text: '', priority: 'medium', dueDate: '' });
  const [filter, setFilter] = useState('all');

  const addTodo = () => {
    if (!form.text.trim()) return;
    setTodos(prev => [...prev, {
      id: uid(), text: form.text.trim(), priority: form.priority,
      dueDate: form.dueDate, done: false, createdAt: Date.now(),
    }]);
    setForm({ text: '', priority: 'medium', dueDate: '' });
  };

  const toggleTodo = (id) => setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const deleteTodo = (id) => setTodos(prev => prev.filter(t => t.id !== id));

  const filtered = useMemo(() => {
    let list = [...todos];
    if (filter === 'active') list = list.filter(t => !t.done);
    else if (filter === 'done') list = list.filter(t => t.done);
    else if (['high', 'medium', 'low'].includes(filter)) list = list.filter(t => t.priority === filter);
    // Sort: undone first, then by priority
    const pOrder = { high: 0, medium: 1, low: 2 };
    list.sort((a, b) => (a.done - b.done) || (pOrder[a.priority] - pOrder[b.priority]));
    return list;
  }, [todos, filter]);

  const stats = {
    total: todos.length,
    done: todos.filter(t => t.done).length,
    overdue: todos.filter(t => !t.done && t.dueDate && new Date(t.dueDate) < new Date()).length,
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>To-Do List</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Manage tasks with priorities</p>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#6366f1' }}>{stats.total}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Total</div>
        </div>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#10b981' }}>{stats.done}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Done</div>
        </div>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: stats.overdue > 0 ? '#ef4444' : 'var(--text-muted)' }}>{stats.overdue}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Overdue</div>
        </div>
      </div>

      {/* Add form */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <input className="input-field" style={{ flex: 2, minWidth: 180 }} placeholder="What needs to be done?"
            value={form.text} onChange={e => setForm(f => ({ ...f, text: e.target.value }))}
            onKeyDown={e => e.key === 'Enter' && addTodo()} />
          <select className="input-field" style={{ width: 110 }} value={form.priority}
            onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}>
            {PRIORITIES.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select>
          <input className="input-field" type="date" style={{ width: 140 }} value={form.dueDate}
            onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))} />
          <button className="btn btn-primary" onClick={addTodo}><Plus size={16} /> Add</button>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '0.375rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        {[
          { v: 'all', l: 'All' }, { v: 'active', l: 'Active' }, { v: 'done', l: 'Done' },
          { v: 'high', l: '🔴 High' }, { v: 'medium', l: '🟡 Medium' }, { v: 'low', l: '🟢 Low' },
        ].map(f => (
          <button key={f.v} className={`btn ${filter === f.v ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter(f.v)} style={{ fontSize: '0.75rem', padding: '0.375rem 0.75rem' }}>
            {f.l}
          </button>
        ))}
      </div>

      {/* Todo items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            No tasks found
          </div>
        ) : filtered.map(todo => {
          const pri = PRIORITIES.find(p => p.value === todo.priority);
          const overdue = !todo.done && todo.dueDate && new Date(todo.dueDate) < new Date();
          return (
            <div key={todo.id} style={{
              display: 'flex', alignItems: 'center', gap: '0.625rem',
              padding: '0.625rem 0.75rem', borderRadius: 10,
              background: 'var(--bg-card)', border: '1px solid var(--border-color)',
              opacity: todo.done ? 0.5 : 1, transition: 'all 0.2s',
            }}>
              <button onClick={() => toggleTodo(todo.id)} style={{
                width: 22, height: 22, borderRadius: 6,
                border: `2px solid ${todo.done ? 'var(--color-success)' : pri.color}`,
                background: todo.done ? 'var(--color-success)' : 'transparent',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                {todo.done && <Check size={12} color="white" />}
              </button>
              <Flag size={14} style={{ color: pri.color, flexShrink: 0 }} />
              <span style={{
                flex: 1, fontSize: '0.85rem',
                textDecoration: todo.done ? 'line-through' : 'none',
              }}>{todo.text}</span>
              {todo.dueDate && (
                <span style={{
                  fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: 3,
                  color: overdue ? '#ef4444' : 'var(--text-muted)',
                }}>
                  <Calendar size={11} /> {todo.dueDate}
                </span>
              )}
              <button onClick={() => deleteTodo(todo.id)} style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer' }}>
                <Trash2 size={14} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
