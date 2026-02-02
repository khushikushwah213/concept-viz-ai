

import { Outlet, Link } from 'react-router-dom';
import { Layers } from 'lucide-react';

const Layout = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', color: 'var(--text-primary)' }}>
      <header className="glass-panel" style={{
        position: 'fixed', top: 0, width: '100%', zIndex: 100,
        borderBottom: '1px solid var(--glass-border)',
        borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0,
        padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <div style={{
            padding: '0.5rem', borderRadius: '8px',
            background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
            boxShadow: '0 0 15px rgba(0, 242, 255, 0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Layers size={24} color="white" />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em', color: 'white' }}>
            Concept<span className="text-gradient">Viz</span>
          </span>
        </Link>
        <nav style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          <Link to="/" style={{ color: 'inherit', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'white'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>Home</Link>
          <Link to="/visualize" style={{ color: 'inherit', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'white'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>Visualize</Link>
          <Link to="/text-to-image" style={{ color: 'inherit', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'white'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>Text to Image</Link>
          <Link to="/text-to-video" style={{ color: 'inherit', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'white'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>Text to Video</Link>
        </nav>
      </header>

      <main style={{ flexGrow: 1, paddingTop: '80px', width: '100%' }}>
        <Outlet />
      </main>

      <footer style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        <p>© 2026 ConceptViz AI. Visualizing the Unseen.</p>
      </footer>
    </div>
  );
};

export default Layout;
