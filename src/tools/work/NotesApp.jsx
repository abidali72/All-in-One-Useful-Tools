/* =========================================
   Notes App — Quick notes with autosave
   Features: Multiple notes, search, autosave
   every 2s, rich text (contenteditable)
   ========================================= */
import { useState, useEffect, useRef } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { uid } from '../../utils/export';
import { Plus, Trash2, Search, StickyNote, Save } from 'lucide-react';

export default function NotesApp() {
  const [notes, setNotes] = useLocalStorage('notes-app', []);
  const [activeId, setActiveId] = useState(notes[0]?.id || null);
  const [search, setSearch] = useState('');
  const [saved, setSaved] = useState(true);
  const editorRef = useRef(null);
  const saveTimer = useRef(null);

  const activeNote = notes.find(n => n.id === activeId);

  const addNote = () => {
    const note = { id: uid(), title: 'Untitled Note', content: '', updatedAt: Date.now() };
    setNotes(prev => [note, ...prev]);
    setActiveId(note.id);
  };

  const deleteNote = (id) => {
    setNotes(prev => prev.filter(n => n.id !== id));
    if (activeId === id) setActiveId(notes.find(n => n.id !== id)?.id || null);
  };

  const updateNote = (id, updates) => {
    setSaved(false);
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      setNotes(prev => prev.map(n => n.id === id ? { ...n, ...updates, updatedAt: Date.now() } : n));
      setSaved(true);
    }, 1000);
  };

  const filtered = search
    ? notes.filter(n => n.title.toLowerCase().includes(search.toLowerCase()) || n.content.toLowerCase().includes(search.toLowerCase()))
    : notes;

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>Notes</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Quick notes with autosave</p>

      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '1rem', minHeight: 500 }}>
        {/* Sidebar */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '0.75rem', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', gap: '0.375rem', marginBottom: '0.75rem' }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <Search size={14} style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input className="input-field" placeholder="Search..." value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ paddingLeft: '1.75rem', fontSize: '0.8rem' }} />
            </div>
            <button className="btn btn-primary" onClick={addNote} style={{ padding: '0.5rem' }}><Plus size={16} /></button>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                <StickyNote size={24} style={{ margin: '0 auto 0.5rem', display: 'block', opacity: 0.4 }} />
                {notes.length === 0 ? 'Create your first note' : 'No results'}
              </div>
            ) : filtered.map(note => (
              <button key={note.id} onClick={() => setActiveId(note.id)} style={{
                width: '100%', textAlign: 'left',
                padding: '0.625rem', borderRadius: 8,
                border: 'none', cursor: 'pointer',
                background: activeId === note.id ? 'var(--accent-glow)' : 'transparent',
                color: activeId === note.id ? 'var(--accent-primary)' : 'var(--text-primary)',
                transition: 'all 0.15s',
              }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: 2 }}>{note.title}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {note.content?.replace(/<[^>]*>/g, '').slice(0, 50) || 'Empty note'}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Editor */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 14, padding: '1rem', display: 'flex', flexDirection: 'column' }}>
          {activeNote ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <input
                  value={activeNote.title}
                  onChange={e => {
                    const title = e.target.value;
                    setNotes(prev => prev.map(n => n.id === activeId ? { ...n, title } : n));
                  }}
                  style={{
                    background: 'none', border: 'none', outline: 'none',
                    fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)',
                    flex: 1,
                  }}
                />
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.7rem', color: saved ? 'var(--color-success)' : 'var(--text-muted)' }}>
                    {saved ? '✓ Saved' : 'Saving...'}
                  </span>
                  <button onClick={() => deleteNote(activeNote.id)}
                    style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer' }}>
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <textarea
                value={activeNote.content}
                onChange={e => updateNote(activeId, { content: e.target.value })}
                placeholder="Start typing..."
                style={{
                  flex: 1, background: 'none', border: 'none', outline: 'none',
                  color: 'var(--text-primary)', fontSize: '0.9rem', lineHeight: 1.7,
                  resize: 'none', fontFamily: 'inherit',
                  minHeight: 300,
                }}
              />

              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                {activeNote.content.length} characters • Updated {new Date(activeNote.updatedAt).toLocaleString()}
              </div>
            </>
          ) : (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
              Select or create a note
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
