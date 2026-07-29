import { personal } from '../data/index.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      aria-label="Site footer"
      style={{
        background: 'rgba(5,11,24,0.95)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(99,179,237,0.08)',
        padding: 'clamp(24px, 3vw, 32px) 0',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <p style={{ color: '#64748b', fontSize: 'clamp(0.72rem, 1.5vw, 0.8rem)' }}>
            © {year} {personal.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}