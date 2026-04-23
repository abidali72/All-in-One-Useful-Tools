/* =========================================
   Sleep Tracker — Log & analyze sleep
   Features: Bedtime/wake inputs, duration calc,
   weekly chart, quality tracking
   ========================================= */
import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { uid } from '../../utils/export';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Moon, Plus, Trash2, Sun } from 'lucide-react';

export default function SleepTracker() {
  const [entries, setEntries] = useLocalStorage('sleep-entries', []);
  const [form, setForm] = useState({ date: new Date().toISOString().split('T')[0], bedtime: '23:00', waketime: '07:00', quality: 3 });

  const calcDuration = (bed, wake) => {
    const [bh, bm] = bed.split(':').map(Number);
    const [wh, wm] = wake.split(':').map(Number);
    let mins = (wh * 60 + wm) - (bh * 60 + bm);
    if (mins < 0) mins += 24 * 60;
    return mins / 60;
  };

  const addEntry = () => {
    const duration = calcDuration(form.bedtime, form.waketime);
    setEntries(prev => [...prev, { id: uid(), ...form, duration, quality: parseInt(form.quality) }]);
    setForm(f => ({ ...f, date: new Date().toISOString().split('T')[0] }));
  };

  const deleteEntry = (id) => setEntries(prev => prev.filter(e => e.id !== id));

  const avgDuration = entries.length > 0 ? entries.reduce((s, e) => s + e.duration, 0) / entries.length : 0;
  const avgQuality = entries.length > 0 ? entries.reduce((s, e) => s + e.quality, 0) / entries.length : 0;

  const chartData = [...entries].slice(-14).map(e => ({
    date: e.date.slice(5),
    hours: parseFloat(e.duration.toFixed(1)),
  }));

  const qualityEmojis = ['😴', '😟', '😐', '🙂', '😊', '😁'];

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Sleep Tracker</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Log sleep hours & view trends</p>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, #312e81, #4338ca)',
          borderRadius: 14, padding: '1rem', color: 'white', textAlign: 'center',
        }}>
          <Moon size={20} style={{ margin: '0 auto 0.25rem', opacity: 0.7 }} />
          <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{avgDuration.toFixed(1)}h</div>
          <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>Avg Sleep</div>
        </div>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', textAlign: 'center' }}>
          <div style={{ fontSize: '1.75rem' }}>{qualityEmojis[Math.round(avgQuality)] || '😴'}</div>
          <div style={{ fontSize: '1rem', fontWeight: 700 }}>{avgQuality.toFixed(1)}/5</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Avg Quality</div>
        </div>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', textAlign: 'center' }}>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#6366f1' }}>{entries.length}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Nights Logged</div>
        </div>
      </div>

      {/* Chart */}
      {chartData.length > 0 && (
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.75rem' }}>Sleep Duration (hours)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <XAxis dataKey="date" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 11 }} width={30} domain={[0, 12]} />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 8, fontSize: '0.8rem' }} />
              <Bar dataKey="hours" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Log form */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.75rem' }}>Log Sleep</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.5rem' }}>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Date</label>
            <input className="input-field" type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
          </div>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>🌙 Bedtime</label>
            <input className="input-field" type="time" value={form.bedtime} onChange={e => setForm(f => ({ ...f, bedtime: e.target.value }))} />
          </div>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>☀️ Wake Up</label>
            <input className="input-field" type="time" value={form.waketime} onChange={e => setForm(f => ({ ...f, waketime: e.target.value }))} />
          </div>
          <div>
            <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Quality (1-5)</label>
            <select className="input-field" value={form.quality} onChange={e => setForm(f => ({ ...f, quality: e.target.value }))}>
              {[1, 2, 3, 4, 5].map(q => <option key={q} value={q}>{q} - {['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent'][q]}</option>)}
            </select>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.75rem' }}>
          <button className="btn btn-primary" onClick={addEntry}><Plus size={16} /> Log Sleep</button>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Duration: <strong>{calcDuration(form.bedtime, form.waketime).toFixed(1)}h</strong>
          </span>
        </div>
      </div>

      {/* History */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
        <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.75rem' }}>History</h3>
        {entries.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1.5rem', fontSize: '0.85rem' }}>No entries yet</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', maxHeight: 250, overflowY: 'auto' }}>
            {[...entries].reverse().map(e => (
              <div key={e.id} style={{
                display: 'flex', alignItems: 'center', gap: '0.625rem',
                padding: '0.5rem 0.75rem', borderRadius: 10, background: 'var(--bg-secondary)', fontSize: '0.8rem',
              }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', width: 70 }}>{e.date}</span>
                <Moon size={13} style={{ color: '#6366f1' }} />
                <span>{e.bedtime}</span>
                <Sun size={13} style={{ color: '#f59e0b' }} />
                <span>{e.waketime}</span>
                <span style={{ flex: 1 }} />
                <span style={{ fontWeight: 600, color: e.duration >= 7 ? '#10b981' : e.duration >= 5 ? '#f59e0b' : '#ef4444' }}>
                  {e.duration.toFixed(1)}h
                </span>
                <span>{qualityEmojis[e.quality]}</span>
                <button onClick={() => deleteEntry(e.id)} style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer' }}><Trash2 size={13} /></button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
