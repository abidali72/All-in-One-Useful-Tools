/* =========================================
   Dashboard Component — Premium Landing Page
   ========================================= */
import tools, { categories } from '../../data/tools';
import { Search } from 'lucide-react';

export default function Dashboard({ searchQuery, onSelectTool }) {
  const filtered = searchQuery
    ? tools.filter(t =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : tools;

  const grouped = categories.map(cat => ({
    ...cat,
    tools: filtered.filter(t => t.category === cat.id),
  })).filter(g => g.tools.length > 0);

  return (
    <div className="animate-fade-in" style={{ padding: '0 0.5rem 2rem' }}>
      {/* Hero Section - Ultra Premium */}
      <div className="hero-section" style={{
        position: 'relative',
        padding: '5rem 2rem 6rem',
        marginBottom: '4rem',
        borderRadius: '24px',
        overflow: 'hidden',
        textAlign: 'center',
        background: 'var(--hero-bg)',
        boxShadow: 'var(--shadow-lg)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
      }}>
        {/* Animated Background Orbs */}
        <div className="hero-orb orb-1"></div>
        <div className="hero-orb orb-2"></div>
        
        <div style={{ position: 'relative', zIndex: 10, maxWidth: '800px', margin: '0 auto' }}>
          <div className="badge-pill mb-6 mx-auto">
            <span className="badge-pulse"></span>
            Seamless Productivity Suite
          </div>
          
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            marginBottom: '1.25rem',
            color: 'var(--text-primary)',
          }}>
            Your Ultimate Everyday
            <br />
            <span style={{
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary), #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundSize: '200% auto',
              animation: 'shimmer 4s linear infinite',
            }}>
              Digital Workspace.
            </span>
          </h1>
          
          <p style={{ 
            color: 'var(--text-secondary)', 
            fontSize: 'clamp(1rem, 2vw, 1.25rem)', 
            maxWidth: '600px', 
            margin: '0 auto 2.5rem',
            lineHeight: 1.6,
          }}>
            Explore a curated collection of 24 powerful tools designed to optimize your daily routines, finances, work, and health.
          </p>
        </div>
      </div>

      {/* Category sections */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 1rem' }}>
        {grouped.map((cat, ci) => (
          <div key={cat.id} style={{ marginBottom: '4rem' }}
            className="animate-fade-in category-section"
            data-delay={ci}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '2rem',
            }}>
              <div className="category-icon-wrapper" style={{ background: `var(--cat-${cat.id}-bg, var(--bg-secondary))` }}>
                <span style={{ fontSize: '1.5rem', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}>{cat.emoji}</span>
              </div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                letterSpacing: '-0.01em',
              }}>
                {cat.name}
              </h3>
              <div style={{
                flex: 1,
                height: '1px',
                background: 'linear-gradient(90deg, var(--border-color), transparent)',
                marginLeft: '1rem',
              }} />
            </div>

            <div className="tools-grid">
              {cat.tools.map((tool, ti) => {
                const Icon = tool.icon;
                return (
                  <div
                    key={tool.id}
                    className="tool-card premium-card"
                    data-category={tool.category}
                    onClick={() => onSelectTool(tool.id)}
                    style={{ animationDelay: `${ti * 0.05}s` }}
                  >
                    <div style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '1rem',
                    }}>
                      <div className="tool-icon-container" style={{
                        background: `${tool.color}15`,
                        color: tool.color,
                        boxShadow: `inset 0 0 0 1px ${tool.color}25`
                      }}>
                        <Icon size={22} strokeWidth={2} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{
                          fontWeight: 700,
                          fontSize: '1.05rem',
                          color: 'var(--text-primary)',
                          marginBottom: '0.35rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}>
                          {tool.name}
                          <div className="arrow-indicator">→</div>
                        </div>
                        <div style={{
                          fontSize: '0.85rem',
                          color: 'var(--text-secondary)',
                          lineHeight: 1.5,
                        }}>
                          {tool.description}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Search size={32} />
            </div>
            <p className="empty-state-title">No tools found</p>
            <p className="empty-state-desc">We couldn't find anything matching "{searchQuery}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
