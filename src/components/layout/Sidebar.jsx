/* =========================================
   Sidebar Component — Navigation with categories
   ========================================= */
import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import tools, { categories } from '../../data/tools';
import { 
  Sun, Moon, ChevronDown, ChevronRight, X, LayoutDashboard 
} from 'lucide-react';

export default function Sidebar({ activeTool, onSelectTool, open, onClose }) {
  const { dark, toggle } = useTheme();
  const [expanded, setExpanded] = useState({ daily: true, finance: true, work: true, health: true, utility: true });

  const toggleCat = (id) => setExpanded(e => ({ ...e, [id]: !e[id] }));

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      {/* Logo / Brand */}
      <div style={{
        padding: '1.25rem 1rem',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: 36, height: 36,
            borderRadius: 10,
            background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.1rem', fontWeight: 700, color: 'white',
          }}>
            T
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
              ToolBox Pro
            </div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
              24 DAILY TOOLS
            </div>
          </div>
        </div>
        {/* Mobile close */}
        <button 
          onClick={onClose}
          className="md:hidden"
          style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
        >
          <X size={20} />
        </button>
      </div>

      {/* Dashboard link */}
      <div style={{ padding: '0.5rem' }}>
        <button
          onClick={() => { onSelectTool(null); onClose(); }}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.625rem 0.75rem',
            borderRadius: 10,
            border: 'none',
            cursor: 'pointer',
            fontSize: '0.875rem',
            fontWeight: 500,
            background: !activeTool ? 'var(--accent-glow)' : 'transparent',
            color: !activeTool ? 'var(--accent-primary)' : 'var(--text-secondary)',
            transition: 'all 0.2s',
          }}
        >
          <LayoutDashboard size={18} />
          Dashboard
        </button>
      </div>

      {/* Category navigation */}
      <nav style={{ padding: '0 0.5rem', flex: 1, overflowY: 'auto' }}>
        {categories.map(cat => {
          const catTools = tools.filter(t => t.category === cat.id);
          const isExpanded = expanded[cat.id];
          return (
            <div key={cat.id} style={{ marginBottom: '0.25rem' }}>
              <button
                onClick={() => toggleCat(cat.id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.5rem 0.75rem',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                <span>{cat.emoji} {cat.name}</span>
                {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>

              {isExpanded && catTools.map(tool => {
                const Icon = tool.icon;
                const isActive = activeTool === tool.id;
                return (
                  <button
                    key={tool.id}
                    onClick={() => { onSelectTool(tool.id); onClose(); }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.625rem',
                      padding: '0.5rem 0.75rem 0.5rem 1.25rem',
                      borderRadius: 8,
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '0.8125rem',
                      fontWeight: isActive ? 500 : 400,
                      background: isActive ? 'var(--accent-glow)' : 'transparent',
                      color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      transition: 'all 0.15s',
                      marginBottom: '1px',
                    }}
                    onMouseEnter={e => {
                      if (!isActive) e.target.style.background = 'var(--bg-secondary)';
                    }}
                    onMouseLeave={e => {
                      if (!isActive) e.target.style.background = 'transparent';
                    }}
                  >
                    <Icon size={16} style={{ color: tool.color, flexShrink: 0 }} />
                    {tool.name}
                  </button>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* Theme toggle */}
      <div style={{
        padding: '1rem',
        borderTop: '1px solid var(--border-color)',
      }}>
        <button
          onClick={toggle}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            padding: '0.625rem',
            borderRadius: 10,
            border: '1px solid var(--border-color)',
            background: 'var(--bg-secondary)',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            fontSize: '0.8125rem',
            fontWeight: 500,
            transition: 'all 0.2s',
          }}
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
          {dark ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>
    </aside>
  );
}
