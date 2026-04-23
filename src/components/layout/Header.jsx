/* =========================================
   Header Component — Search bar & mobile menu
   ========================================= */
import { Search, Menu } from 'lucide-react';

export default function Header({ searchQuery, onSearchChange, onMenuToggle, title }) {
  return (
    <header className="header-bar" style={{
      padding: '0.75rem 1.5rem',
      borderBottom: '1px solid var(--border-color)',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      background: 'var(--bg-card)',
      position: 'sticky',
      top: 0,
      zIndex: 30,
      backdropFilter: 'blur(12px)',
    }}>
      {/* Mobile menu button */}
      <button
        onClick={onMenuToggle}
        className="md:hidden"
        style={{
          background: 'none', border: 'none',
          color: 'var(--text-secondary)', cursor: 'pointer',
          display: 'none',
        }}
        id="mobile-menu-btn"
      >
        <Menu size={22} />
      </button>

      {/* Page title */}
      <h1 style={{
        fontSize: '1.125rem',
        fontWeight: 700,
        color: 'var(--text-primary)',
        flex: 1,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      }}>
        {title || 'Dashboard'}
      </h1>

      {/* Search bar */}
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: 320,
      }}>
        <Search
          size={16}
          style={{
            position: 'absolute',
            left: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)',
            pointerEvents: 'none',
          }}
        />
        <input
          type="text"
          placeholder="Search tools..."
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          className="input-field"
          style={{ paddingLeft: '2.25rem' }}
          id="search-tools-input"
        />
      </div>

      <style>{`
        @media (max-width: 768px) {
          #mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </header>
  );
}
