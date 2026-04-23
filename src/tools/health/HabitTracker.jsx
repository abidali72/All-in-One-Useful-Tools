/* =========================================
   Habit Tracker — Streak system
   Features: Create habits, mark daily,
   GitHub-style contribution calendar,
   longest streak badge
   ========================================= */
import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { uid } from '../../utils/export';
import { Plus, Trash2, Target, Trophy, Flame } from 'lucide-react';

export default function HabitTracker() {
  const [habits, setHabits] = useLocalStorage('habit-tracker', []);
  const [newHabit, setNewHabit] = useState('');
  const today = new Date().toISOString().split('T')[0];

  const addHabit = () => {
    if (!newHabit.trim()) return;
    setHabits(prev => [...prev, { id: uid(), name: newHabit.trim(), completions: {}, createdAt: today }]);
    setNewHabit('');
  };

  const toggleDay = (habitId, date) => {
    setHabits(prev => prev.map(h => {
      if (h.id !== habitId) return h;
      const completions = { ...h.completions };
      if (completions[date]) delete completions[date];
      else completions[date] = true;
      return { ...h, completions };
    }));
  };

  const deleteHabit = (id) => setHabits(prev => prev.filter(h => h.id !== id));

  const calcStreak = (habit) => {
    let streak = 0;
    const d = new Date();
    while (true) {
      const key = d.toISOString().split('T')[0];
      if (habit.completions[key]) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else break;
    }
    return streak;
  };

  const calcLongest = (habit) => {
    const dates = Object.keys(habit.completions).sort();
    if (dates.length === 0) return 0;
    let max = 1, current = 1;
    for (let i = 1; i < dates.length; i++) {
      const prev = new Date(dates[i - 1]);
      const curr = new Date(dates[i]);
      const diff = (curr - prev) / (1000 * 60 * 60 * 24);
      if (diff === 1) { current++; max = Math.max(max, current); }
      else current = 1;
    }
    return Math.max(max, current);
  };

  // Generate last 84 days (12 weeks) for calendar
  const calendarDays = Array.from({ length: 84 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (83 - i));
    return d.toISOString().split('T')[0];
  });

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Habit Tracker</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Build habits with streak tracking</p>

      {/* Add habit */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <input className="input-field" placeholder="New habit (e.g. Read 30 min)" value={newHabit}
          onChange={e => setNewHabit(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addHabit()} style={{ flex: 1 }} />
        <button className="btn btn-primary" onClick={addHabit}><Plus size={16} /> Add</button>
      </div>

      {habits.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          <Target size={40} style={{ margin: '0 auto 0.75rem', display: 'block', opacity: 0.4 }} />
          <p>Add your first habit to start tracking</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {habits.map(habit => {
            const streak = calcStreak(habit);
            const longest = calcLongest(habit);
            const totalDays = Object.keys(habit.completions).length;
            const doneToday = !!habit.completions[today];

            return (
              <div key={habit.id} style={{
                background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                borderRadius: 14, padding: '1.25rem',
              }}>
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                    <button onClick={() => toggleDay(habit.id, today)} style={{
                      width: 28, height: 28, borderRadius: 8,
                      border: `2px solid ${doneToday ? '#10b981' : 'var(--border-color)'}`,
                      background: doneToday ? '#10b981' : 'transparent',
                      cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'white', fontSize: '0.8rem', fontWeight: 700,
                    }}>
                      {doneToday && '✓'}
                    </button>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{habit.name}</h3>
                  </div>
                  <button onClick={() => deleteHabit(habit.id)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                    <Trash2 size={15} />
                  </button>
                </div>

                {/* Stats */}
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.8rem' }}>
                    <Flame size={14} style={{ color: streak > 0 ? '#f59e0b' : 'var(--text-muted)' }} />
                    <span style={{ fontWeight: 700, color: '#f59e0b' }}>{streak}</span>
                    <span style={{ color: 'var(--text-muted)' }}>streak</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.8rem' }}>
                    <Trophy size={14} style={{ color: '#6366f1' }} />
                    <span style={{ fontWeight: 700, color: '#6366f1' }}>{longest}</span>
                    <span style={{ color: 'var(--text-muted)' }}>best</span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {totalDays} total days
                  </div>
                </div>

                {/* Calendar grid - GitHub style */}
                <div style={{ overflowX: 'auto' }}>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(12, 1fr)',
                    gridTemplateRows: 'repeat(7, 1fr)',
                    gap: 3,
                    gridAutoFlow: 'column',
                  }}>
                    {calendarDays.map(date => (
                      <div
                        key={date}
                        onClick={() => toggleDay(habit.id, date)}
                        title={date}
                        style={{
                          width: 16, height: 16,
                          borderRadius: 3,
                          background: habit.completions[date]
                            ? '#10b981'
                            : 'var(--bg-secondary)',
                          cursor: 'pointer',
                          transition: 'background 0.15s',
                          opacity: habit.completions[date] ? 1 : 0.6,
                        }}
                      />
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.6rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    <span>12 weeks ago</span>
                    <span>Today</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
