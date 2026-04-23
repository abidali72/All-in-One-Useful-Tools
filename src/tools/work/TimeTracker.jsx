/* =========================================
   Time Tracker — Track work hours per project
   Features: Start/pause/stop timer, session
   history, daily/weekly totals
   ========================================= */
import { useState, useEffect, useRef } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { uid } from '../../utils/export';
import { Play, Pause, Square, Trash2, Clock, Timer } from 'lucide-react';

export default function TimeTracker() {
  const [sessions, setSessions] = useLocalStorage('time-sessions', []);
  const [projects, setProjects] = useLocalStorage('time-projects', ['General']);
  const [activeProject, setActiveProject] = useState('General');
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setElapsed(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running, startTime]);

  const start = () => {
    setStartTime(Date.now() - elapsed * 1000);
    setRunning(true);
  };

  const pause = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
  };

  const stop = () => {
    if (elapsed > 0) {
      setSessions(prev => [...prev, {
        id: uid(), project: activeProject,
        duration: elapsed, date: new Date().toISOString().split('T')[0],
        startedAt: new Date(startTime).toLocaleTimeString(),
      }]);
    }
    setRunning(false);
    setElapsed(0);
    setStartTime(null);
    clearInterval(intervalRef.current);
  };

  const deleteSession = (id) => setSessions(prev => prev.filter(s => s.id !== id));

  const addProject = () => {
    const name = prompt('Project name:');
    if (name && !projects.includes(name)) setProjects(prev => [...prev, name]);
  };

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const today = new Date().toISOString().split('T')[0];
  const todayTotal = sessions.filter(s => s.date === today).reduce((sum, s) => sum + s.duration, 0);
  const weekTotal = sessions.filter(s => {
    const d = new Date(s.date);
    const now = new Date();
    const diff = (now - d) / (1000 * 60 * 60 * 24);
    return diff < 7;
  }).reduce((sum, s) => sum + s.duration, 0);

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Time Tracker</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Track work hours per project</p>

      {/* Timer */}
      <div style={{
        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        borderRadius: 16, padding: '2rem', color: 'white', textAlign: 'center', marginBottom: '1.5rem',
      }}>
        <div style={{ fontSize: '0.85rem', opacity: 0.8, marginBottom: '0.5rem' }}>
          {activeProject}
        </div>
        <div style={{
          fontSize: '3.5rem', fontWeight: 800, fontVariantNumeric: 'tabular-nums',
          marginBottom: '1.5rem', letterSpacing: '0.05em',
        }}>
          {formatTime(elapsed)}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
          {!running ? (
            <button onClick={start} style={{
              width: 56, height: 56, borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.4)',
              color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Play size={24} />
            </button>
          ) : (
            <button onClick={pause} style={{
              width: 56, height: 56, borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.4)',
              color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Pause size={24} />
            </button>
          )}
          <button onClick={stop} style={{
            width: 56, height: 56, borderRadius: '50%',
            background: 'rgba(239,68,68,0.3)', border: '2px solid rgba(239,68,68,0.5)',
            color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Square size={20} />
          </button>
        </div>
      </div>

      {/* Project selector */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {projects.map(p => (
          <button key={p} className={`btn ${activeProject === p ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveProject(p)} style={{ fontSize: '0.8rem' }}>
            {p}
          </button>
        ))}
        <button className="btn btn-secondary" onClick={addProject} style={{ fontSize: '0.8rem' }}>+ Project</button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Today</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#6366f1' }}>{formatTime(todayTotal)}</div>
        </div>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>This Week</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#10b981' }}>{formatTime(weekTotal)}</div>
        </div>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sessions</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{sessions.length}</div>
        </div>
      </div>

      {/* Session history */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem' }}>
        <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.75rem' }}>Session History</h3>
        {sessions.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1.5rem', fontSize: '0.85rem' }}>No sessions yet</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', maxHeight: 300, overflowY: 'auto' }}>
            {[...sessions].reverse().map(s => (
              <div key={s.id} style={{
                display: 'flex', alignItems: 'center', gap: '0.625rem',
                padding: '0.5rem 0.75rem', borderRadius: 10, background: 'var(--bg-secondary)', fontSize: '0.8rem',
              }}>
                <Timer size={14} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                <span className="badge" style={{ background: '#6366f122', color: '#6366f1' }}>{s.project}</span>
                <span style={{ flex: 1, color: 'var(--text-muted)' }}>{s.startedAt}</span>
                <span style={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{formatTime(s.duration)}</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{s.date}</span>
                <button onClick={() => deleteSession(s.id)} style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer' }}>
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
