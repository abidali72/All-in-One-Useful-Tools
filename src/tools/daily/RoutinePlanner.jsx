/* =========================================
   Routine Planner — Daily time-blocking
   Features: 24-hour timeline, add/edit blocks,
   color-coded activities, persistent schedules
   ========================================= */
import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { uid } from '../../utils/export';
import { Plus, Trash2, Clock } from 'lucide-react';

const BLOCK_COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#3b82f6', '#8b5cf6', '#14b8a6'];
const HOURS = Array.from({ length: 24 }, (_, i) => i);

export default function RoutinePlanner() {
  const [blocks, setBlocks] = useLocalStorage('routine-blocks', []);
  const [form, setForm] = useState({ title: '', start: '09:00', end: '10:00', color: BLOCK_COLORS[0] });

  const addBlock = () => {
    if (!form.title.trim()) return;
    setBlocks(prev => [...prev, { ...form, id: uid() }].sort((a, b) => a.start.localeCompare(b.start)));
    setForm({ title: '', start: '09:00', end: '10:00', color: BLOCK_COLORS[0] });
  };

  const deleteBlock = (id) => setBlocks(prev => prev.filter(b => b.id !== id));

  const timeToPos = (time) => {
    const [h, m] = time.split(':').map(Number);
    return ((h + m / 60) / 24) * 100;
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Daily Routine Planner</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Plan your day with time blocks</p>

      {/* Add block */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'end' }}>
          <div style={{ flex: 2, minWidth: 150 }}>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: 2 }}>Activity</label>
            <input className="input-field" placeholder="e.g. Morning workout" value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && addBlock()} />
          </div>
          <div style={{ width: 110 }}>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: 2 }}>Start</label>
            <input className="input-field" type="time" value={form.start}
              onChange={e => setForm(f => ({ ...f, start: e.target.value }))} />
          </div>
          <div style={{ width: 110 }}>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: 2 }}>End</label>
            <input className="input-field" type="time" value={form.end}
              onChange={e => setForm(f => ({ ...f, end: e.target.value }))} />
          </div>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: 2 }}>Color</label>
            <div style={{ display: 'flex', gap: 4 }}>
              {BLOCK_COLORS.map(c => (
                <button key={c} onClick={() => setForm(f => ({ ...f, color: c }))} style={{
                  width: 24, height: 24, borderRadius: 6, background: c, border: form.color === c ? '2px solid white' : '2px solid transparent',
                  cursor: 'pointer', transition: 'transform 0.15s',
                }} />
              ))}
            </div>
          </div>
          <button className="btn btn-primary" onClick={addBlock}><Plus size={16} /></button>
        </div>
      </div>

      {/* Timeline */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', overflowX: 'auto' }}>
        <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Clock size={16} /> Today's Schedule
        </h3>

        <div style={{ position: 'relative', minHeight: blocks.length > 0 ? 'auto' : 200 }}>
          {HOURS.map(h => (
            <div key={h} style={{
              display: 'flex', alignItems: 'flex-start', minHeight: 48,
              borderTop: '1px solid var(--border-color)',
            }}>
              <div style={{
                width: 50, fontSize: '0.7rem', color: 'var(--text-muted)',
                padding: '0.25rem 0', flexShrink: 0, textAlign: 'right', paddingRight: 8,
              }}>
                {h.toString().padStart(2, '0')}:00
              </div>
              <div style={{ flex: 1, position: 'relative', minHeight: 48 }}>
                {blocks.filter(b => {
                  const bh = parseInt(b.start.split(':')[0]);
                  return bh === h;
                }).map(block => {
                  const startMin = parseInt(block.start.split(':')[1]);
                  const endH = parseInt(block.end.split(':')[0]);
                  const endMin = parseInt(block.end.split(':')[1]);
                  const durationMin = (endH * 60 + endMin) - (h * 60 + startMin);
                  const height = Math.max(durationMin * 0.75, 28);
                  return (
                    <div key={block.id} style={{
                      position: 'absolute',
                      top: startMin * 0.75,
                      left: 4, right: 4,
                      height,
                      background: block.color + '22',
                      borderLeft: `3px solid ${block.color}`,
                      borderRadius: 6,
                      padding: '0.25rem 0.5rem',
                      fontSize: '0.75rem',
                      fontWeight: 500,
                      color: block.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}>
                      <span>{block.title} ({block.start}-{block.end})</span>
                      <button onClick={() => deleteBlock(block.id)} style={{
                        background: 'none', border: 'none', cursor: 'pointer', color: block.color, opacity: 0.7
                      }}>
                        <Trash2 size={12} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {blocks.length === 0 && (
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--text-muted)', fontSize: '0.85rem', pointerEvents: 'none',
            }}>
              Add time blocks to build your routine
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
