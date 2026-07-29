import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FiCode } from 'react-icons/fi';
import { navLinks } from '../data/index.js';

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [activeLink, setActiveLink] = useState('home');

  /* Detect scroll → apply glassmorphism */
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  /* Prevent body scroll when mobile drawer is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  /* Close drawer on viewport resize to tablet+ */
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  /* ── Variants ─────────────────────────────────────────── */
  const drawerVariants = {
    hidden:  { x: '100%', opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 260, damping: 28 },
    },
    exit: {
      x: '100%',
      opacity: 0,
      transition: { duration: 0.25, ease: 'easeIn' },
    },
  };

  const itemVariants = {
    hidden:  { x: 30, opacity: 0 },
    visible: (i) => ({
      x: 0,
      opacity: 1,
      transition: { delay: i * 0.07, duration: 0.35, ease: 'easeOut' },
    }),
  };

  return (
    <>
      {/* ── Main Navbar ─────────────────────────────────── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        aria-label="Primary navigation"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          /* Use explicit padding so the right-side hamburger is never clipped */
          padding: '0 clamp(12px, 4vw, var(--container-px))',
          transition: 'background 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease',
          ...(scrolled
            ? {
              background: 'rgba(5, 11, 24, 0.88)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(99, 179, 237, 0.10)',
              boxShadow: '0 4px 30px rgba(0,0,0,0.4)',
            }
            : { background: 'transparent' }),
        }}
      >
        {/* ── Logo ──────────────────────────────────────── */}
        <Link
          to="home"
          smooth
          duration={600}
          offset={-64}
          style={{ cursor: 'pointer', textDecoration: 'none', flexShrink: 0 }}
          aria-label="Go to top"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '34px',
                height: '34px',
                borderRadius: '9px',
                background: 'linear-gradient(135deg, #22d3ee, #a78bfa)',
                boxShadow: '0 0 16px rgba(34,211,238,0.4)',
                flexShrink: 0,
              }}
            >
              <FiCode size={17} color="#fff" />
            </span>
            <span
              style={{
                fontWeight: 800,
                fontSize: 'clamp(0.95rem, 2.5vw, 1.15rem)',
                background: 'linear-gradient(135deg, #22d3ee, #a78bfa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                letterSpacing: '-0.02em',
              }}
            >
              sanjay.dev
            </span>
          </motion.div>
        </Link>

        {/* ── Desktop Links ─────────────────────────────── */}
        <ul
          className="hidden-mobile"
          style={{
            display: 'flex',
            listStyle: 'none',
            gap: 'clamp(20px, 3vw, 36px)',
            alignItems: 'center',
          }}
        >
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link
                to={link.id}
                smooth
                duration={600}
                offset={-64}
                spy
                onSetActive={() => setActiveLink(link.id)}
                className={`nav-link${activeLink === link.id ? ' active' : ''}`}
                role="link"
                aria-label={`Navigate to ${link.label} section`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* ── CTA + Hamburger ───────────────────────────── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0, minWidth: 0 }}>
          {/* Desktop CTA */}
          <a
            href="mailto:sanjaykumar.dev72@gmail.com"
            className="btn-primary hidden-mobile"
            style={{ padding: '8px 20px', fontSize: '0.82rem' }}
            aria-label="Hire me via email"
          >
            Hire Me
          </a>

          {/* Hamburger — mobile only */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            className="show-mobile"
            style={{
              background: 'rgba(34,211,238,0.08)',
              border: '1.5px solid rgba(34,211,238,0.2)',
              borderRadius: '10px',
              padding: '7px',
              cursor: 'pointer',
              color: '#22d3ee',
              display: 'none',       /* toggled by .show-mobile class */
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {menuOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
          </motion.button>
        </div>
      </motion.nav>

      {/* ── Mobile Drawer ────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={closeMenu}
              aria-hidden="true"
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(5, 11, 24, 0.72)',
                backdropFilter: 'blur(4px)',
                zIndex: 998,
              }}
            />

            {/* Drawer panel */}
            <motion.div
              key="drawer"
              id="mobile-drawer"
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              style={{
                position: 'fixed',
                top: 0,
                right: 0,
                bottom: 0,
                width: 'min(82vw, 300px)',
                background: 'rgba(5, 11, 24, 0.97)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                borderLeft: '1px solid rgba(99,179,237,0.12)',
                zIndex: 999,
                display: 'flex',
                flexDirection: 'column',
                padding: '72px 28px 36px',
                overflowY: 'auto',
              }}
            >
              {/* Close button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={closeMenu}
                aria-label="Close navigation menu"
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: 'rgba(34,211,238,0.08)',
                  border: '1.5px solid rgba(34,211,238,0.2)',
                  borderRadius: '10px',
                  padding: '8px',
                  cursor: 'pointer',
                  color: '#22d3ee',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <HiX size={20} />
              </motion.button>

              {/* Mobile Nav Links */}
              <nav aria-label="Mobile navigation links">
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {navLinks.map((link, i) => (
                    <motion.li
                      key={link.id}
                      custom={i}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      <Link
                        to={link.id}
                        smooth
                        duration={600}
                        offset={-64}
                        onClick={closeMenu}
                        style={{
                          display: 'block',
                          padding: '13px 16px',
                          borderRadius: '10px',
                          color: activeLink === link.id ? '#22d3ee' : '#94a3b8',
                          fontWeight: activeLink === link.id ? 600 : 400,
                          fontSize: '1.02rem',
                          textDecoration: 'none',
                          cursor: 'pointer',
                          background: activeLink === link.id
                            ? 'rgba(34,211,238,0.06)'
                            : 'transparent',
                          borderLeft: activeLink === link.id
                            ? '3px solid #22d3ee'
                            : '3px solid transparent',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              {/* Mobile CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                style={{ marginTop: 'auto', paddingTop: '24px' }}
              >
                <a
                  href="mailto:sanjaykumar.dev72@gmail.com"
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={closeMenu}
                >
                  Hire Me
                </a>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
