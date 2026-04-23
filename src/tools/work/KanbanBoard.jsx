/* =========================================
   Kanban Board — Drag & drop task manager
   Features: Three columns, add/edit/delete
   cards, drag between columns
   ========================================= */
import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { uid } from '../../utils/export';
import { Plus, Trash2, GripVertical, MoreHorizontal } from 'lucide-react';

const COLUMNS = [
  { id: 'todo', title: 'To Do', color: '#6366f1' },
  { id: 'progress', title: 'In Progress', color: '#f59e0b' },
  { id: 'done', title: 'Done', color: '#10b981' },
];

export default function KanbanBoard() {
  const [cards, setCards] = useLocalStorage('kanban-cards', []);
  const [draggedCard, setDraggedCard] = useState(null);
  const [addingTo, setAddingTo] = useState(null);
  const [newTitle, setNewTitle] = useState('');

  const addCard = (columnId) => {
    if (!newTitle.trim()) return;
    setCards(prev => [...prev, { id: uid(), title: newTitle.trim(), column: columnId, createdAt: Date.now() }]);
    setNewTitle('');
    setAddingTo(null);
  };

  const deleteCard = (id) => setCards(prev => prev.filter(c => c.id !== id));

  const moveCard = (cardId, toColumn) => {
    setCards(prev => prev.map(c => c.id === cardId ? { ...c, column: toColumn } : c));
  };

  // Drag handlers
  const handleDragStart = (e, card) => {
    setDraggedCard(card);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, columnId) => {
    e.preventDefault();
    if (draggedCard) {
      moveCard(draggedCard.id, columnId);
      setDraggedCard(null);
    }
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Project Board</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Kanban-style task management</p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1rem',
        alignItems: 'start',
      }}>
        {COLUMNS.map(col => {
          const colCards = cards.filter(c => c.column === col.id);
          return (
            <div
              key={col.id}
              className="kanban-column"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, col.id)}
            >
              {/* Column header */}
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                marginBottom: '0.75rem',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: col.color }} />
                  <h3 style={{ fontSize: '0.85rem', fontWeight: 700 }}>{col.title}</h3>
                  <span style={{
                    fontSize: '0.7rem', fontWeight: 600, padding: '0.125rem 0.5rem',
                    borderRadius: 10, background: col.color + '20', color: col.color,
                  }}>
                    {colCards.length}
                  </span>
                </div>
                <button onClick={() => setAddingTo(addingTo === col.id ? null : col.id)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                  <Plus size={16} />
                </button>
              </div>

              {/* Add card form */}
              {addingTo === col.id && (
                <div style={{ marginBottom: '0.5rem' }}>
                  <input
                    className="input-field"
                    placeholder="Card title..."
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && addCard(col.id)}
                    autoFocus
                    style={{ marginBottom: '0.375rem' }}
                  />
                  <div style={{ display: 'flex', gap: '0.375rem' }}>
                    <button className="btn btn-primary" onClick={() => addCard(col.id)} style={{ flex: 1, fontSize: '0.75rem' }}>Add</button>
                    <button className="btn btn-secondary" onClick={() => { setAddingTo(null); setNewTitle(''); }} style={{ fontSize: '0.75rem' }}>Cancel</button>
                  </div>
                </div>
              )}

              {/* Cards */}
              {colCards.map(card => (
                <div
                  key={card.id}
                  className="kanban-card"
                  draggable
                  onDragStart={(e) => handleDragStart(e, card)}
                  style={{
                    borderLeft: `3px solid ${col.color}`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <GripVertical size={14} style={{ color: 'var(--text-muted)', cursor: 'grab', flexShrink: 0 }} />
                    <span style={{ flex: 1, fontSize: '0.85rem' }}>{card.title}</span>
                    <button onClick={() => deleteCard(card.id)}
                      style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}

              {colCards.length === 0 && addingTo !== col.id && (
                <div style={{
                  textAlign: 'center', padding: '1.5rem 0.5rem',
                  color: 'var(--text-muted)', fontSize: '0.8rem',
                  border: '2px dashed var(--border-color)',
                  borderRadius: 8,
                }}>
                  Drop cards here
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
