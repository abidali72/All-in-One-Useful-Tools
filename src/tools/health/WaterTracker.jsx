/* =========================================
   Water Tracker — Track daily water intake
   Features: Click cups to log, daily goal,
   streak tracking, daily reset
   ========================================= */
import { useState, useEffect } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Droplets, Trophy, Target } from 'lucide-react';

export default function WaterTracker() {
  const today = new Date().toISOString().split('T')[0];
  const [data, setData] = useLocalStorage('water-tracker', { history: {}, goal: 8 });
  const todayCount = data.history[today] || 0;

  const addCup = () => {
    setData(prev => ({
      ...prev,
      history: { ...prev.history, [today]: (prev.history[today] || 0) + 1 },
    }));
  };

  const removeCup = () => {
    setData(prev => ({
      ...prev,
      history: { ...prev.history, [today]: Math.max(0, (prev.history[today] || 0) - 1) },
    }));
  };

  const setGoal = (g) => setData(prev => ({ ...prev, goal: g }));

  const pct = Math.min((todayCount / data.goal) * 100, 100);
  const goalReached = todayCount >= data.goal;

  // Streak calculation
  const calcStreak = () => {
    let streak = 0;
    const d = new Date();
    // Start from yesterday if today not complete
    if (!goalReached) d.setDate(d.getDate() - 1);
    while (true) {
      const key = d.toISOString().split('T')[0];
      if ((data.history[key] || 0) >= data.goal) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else break;
    }
    if (goalReached) streak++;
    return streak;
  };
  const streak = calcStreak();

  // Last 7 days
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().split('T')[0];
    return {
      day: d.toLocaleDateString('en', { weekday: 'short' }),
      date: key,
      cups: data.history[key] || 0,
    };
  });

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Water Tracker</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Stay hydrated every day</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
        {/* Main tracker */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1.5rem', textAlign: 'center' }}>
          {/* Water animation */}
          <div style={{
            width: 160, height: 200, margin: '0 auto 1.5rem',
            borderRadius: '0 0 40% 40%',
            border: '4px solid #3b82f6',
            position: 'relative', overflow: 'hidden',
            background: 'var(--bg-secondary)',
          }}>
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              height: `${pct}%`,
              background: 'linear-gradient(180deg, #60a5fa, #3b82f6)',
              transition: 'height 0.5s ease',
              borderRadius: '0 0 36% 36%',
            }} />
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexDirection: 'column', zIndex: 1,
            }}>
              <Droplets size={28} style={{ color: pct > 50 ? 'white' : '#3b82f6', marginBottom: 4 }} />
              <span style={{ fontSize: '2rem', fontWeight: 800, color: pct > 50 ? 'white' : 'var(--text-primary)' }}>
                {todayCount}
              </span>
              <span style={{ fontSize: '0.75rem', color: pct > 50 ? 'rgba(255,255,255,0.8)' : 'var(--text-muted)' }}>
                / {data.goal} cups
              </span>
            </div>
          </div>

          {goalReached && (
            <div style={{
              background: '#10b98122', color: '#10b981', padding: '0.5rem 1rem',
              borderRadius: 10, fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem',
            }}>
              🎉 Goal reached! Great job!
            </div>
          )}

          {/* Add/Remove buttons */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <button onClick={removeCup} className="btn btn-secondary" style={{ fontSize: '1.25rem', width: 48, height: 48, borderRadius: 12 }}>−</button>
            <button onClick={addCup} className="btn btn-primary" style={{ fontSize: '1.25rem', width: 48, height: 48, borderRadius: 12, background: '#3b82f6' }}>+</button>
          </div>

          {/* Cups grid */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
            {Array.from({ length: data.goal }, (_, i) => (
              <div key={i} onClick={() => {
                setData(prev => ({ ...prev, history: { ...prev.history, [today]: i + 1 } }));
              }} style={{
                width: 36, height: 44,
                border: `2px solid ${i < todayCount ? '#3b82f6' : 'var(--border-color)'}`,
                borderRadius: '0 0 10px 10px',
                cursor: 'pointer',
                background: i < todayCount ? 'linear-gradient(180deg, #60a5fa, #3b82f6)' : 'transparent',
                transition: 'all 0.2s',
              }} />
            ))}
          </div>

          {/* Goal setter */}
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Daily goal:
            <select value={data.goal} onChange={e => setGoal(parseInt(e.target.value))}
              style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 6, padding: '0.25rem', color: 'var(--text-primary)', marginLeft: 4 }}>
              {[4, 5, 6, 7, 8, 10, 12].map(g => <option key={g} value={g}>{g} cups</option>)}
            </select>
          </div>
        </div>

        {/* Stats & History */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Streak */}
          <div style={{
            background: 'linear-gradient(135deg, #f59e0b, #f97316)',
            borderRadius: 14, padding: '1.25rem', color: 'white',
            display: 'flex', alignItems: 'center', gap: '1rem',
          }}>
            <Trophy size={32} style={{ opacity: 0.8 }} />
            <div>
              <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>Current Streak</div>
              <div style={{ fontSize: '2rem', fontWeight: 800 }}>{streak} days</div>
            </div>
          </div>

          {/* Last 7 days */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
            <h3 style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.75rem' }}>Last 7 Days</h3>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {last7.map(day => {
                const dayPct = Math.min((day.cups / data.goal) * 100, 100);
                return (
                  <div key={day.date} style={{ flex: 1, textAlign: 'center' }}>
                    <div style={{
                      height: 80, background: 'var(--bg-secondary)', borderRadius: 6,
                      display: 'flex', alignItems: 'flex-end', overflow: 'hidden', marginBottom: 4,
                    }}>
                      <div style={{
                        width: '100%', height: `${dayPct}%`,
                        background: dayPct >= 100 ? '#10b981' : '#3b82f6',
                        borderRadius: '4px 4px 0 0', transition: 'height 0.3s',
                        minHeight: day.cups > 0 ? 4 : 0,
                      }} />
                    </div>
                    <div style={{ fontSize: '0.65rem', fontWeight: 600 }}>{day.cups}</div>
                    <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>{day.day}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
