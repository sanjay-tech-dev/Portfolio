import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiGithub, FiLinkedin, FiMail, FiArrowDown, FiDownload } from 'react-icons/fi';
import { personal, socialLinks } from '../data/index.js';

/* ── Typing Effect Hook ─────────────────────────────────── */
function useTypingEffect(words, typingSpeed = 90, pauseDuration = 1800) {
  const [displayed, setDisplayed] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const delay = deleting ? 45 : typingSpeed;

    const timer = setTimeout(() => {
      if (!deleting) {
        setDisplayed(current.slice(0, charIndex + 1));
        if (charIndex + 1 === current.length) {
          setTimeout(() => setDeleting(true), pauseDuration);
        } else {
          setCharIndex((c) => c + 1);
        }
      } else {
        setDisplayed(current.slice(0, charIndex - 1));
        if (charIndex - 1 === 0) {
          setDeleting(false);
          setWordIndex((w) => (w + 1) % words.length);
          setCharIndex(0);
        } else {
          setCharIndex((c) => c - 1);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIndex, deleting, wordIndex, words, typingSpeed, pauseDuration]);

  return displayed;
}

/* ── Social Icon Button ─────────────────────────────────── */
function SocialBtn({ href, icon: Icon, label }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ y: -4, scale: 1.12 }}
      whileTap={{ scale: 0.93 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '44px',
        height: '44px',
        borderRadius: '12px',
        background: 'rgba(34,211,238,0.06)',
        border: '1.5px solid rgba(34,211,238,0.15)',
        color: '#94a3b8',
        textDecoration: 'none',
        transition: 'all 0.25s ease',
        fontSize: '1.2rem',
        flexShrink: 0,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = '#22d3ee';
        e.currentTarget.style.borderColor = 'rgba(34,211,238,0.45)';
        e.currentTarget.style.boxShadow = '0 0 20px rgba(34,211,238,0.25)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = '#94a3b8';
        e.currentTarget.style.borderColor = 'rgba(34,211,238,0.15)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <Icon />
    </motion.a>
  );
}

/* ── Hero ───────────────────────────────────────────────── */
export default function Hero() {
  const roles = ['Full Stack Developer'];
  const role = useTypingEffect(roles);

  /* ── Animation Variants ──────────────────────────────── */
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const fadeUp = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.65, ease: 'easeOut' } },
  };

  return (
    <section
      id="home"
      aria-label="Hero section"
      className="grid-bg"
      style={{
        position: 'relative',
        minHeight: '100svh',          /* use svh for mobile browsers */
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        paddingTop: '64px',           /* matches navbar height */
      }}
    >
      {/* ── Background Glow Orbs ─────────────────────────── */}
      <div
        className="glow-orb"
        aria-hidden="true"
        style={{
          width: 'clamp(260px, 55vw, 620px)',
          height: 'clamp(260px, 55vw, 620px)',
          background: 'radial-gradient(circle, rgba(34,211,238,0.14) 0%, transparent 70%)',
          top: '-80px',
          left: '-80px',
        }}
      />
      <div
        className="glow-orb"
        aria-hidden="true"
        style={{
          width: 'clamp(200px, 45vw, 520px)',
          height: 'clamp(200px, 45vw, 520px)',
          background: 'radial-gradient(circle, rgba(167,139,250,0.12) 0%, transparent 70%)',
          bottom: '0',
          right: '-40px',
        }}
      />

      {/* ── Content ──────────────────────────────────────── */}
      <div className="container" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          style={{ maxWidth: '820px' }}
        >
          {/* Tag line */}
          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: 'clamp(0.72rem, 2vw, 0.85rem)',
              color: '#22d3ee',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                width: '28px',
                height: '1.5px',
                background: '#22d3ee',
                borderRadius: '1px',
                flexShrink: 0,
              }}
            />
            Welcome to my portfolio
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={fadeUp}
            style={{
              fontSize: 'clamp(2.2rem, 8vw, 5.5rem)',
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              marginBottom: '14px',
            }}
          >
            Hi, I'm{' '}
            <span className="gradient-text">{personal.name}</span>
          </motion.h1>

          {/* Typing role */}
          <motion.div
            variants={fadeUp}
            style={{
              fontSize: 'clamp(1.1rem, 3.5vw, 2rem)',
              fontWeight: 700,
              marginBottom: '20px',
              color: '#e2e8f0',
              minHeight: '2.4rem',
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '4px',
            }}
          >
            <span
              style={{
                background: 'linear-gradient(135deg, #a78bfa, #60a5fa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {role}
            </span>
            <span className="cursor-blink" aria-hidden="true" />
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={fadeUp}
            style={{
              fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
              color: '#94a3b8',
              maxWidth: '560px',
              lineHeight: 1.8,
              marginBottom: 'clamp(28px, 5vw, 40px)',
            }}
          >
            {personal.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            className="hero-cta-group"
            style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap',
              marginBottom: 'clamp(32px, 6vw, 48px)',
            }}
          >
            <Link to="projects" smooth duration={700} offset={-64} style={{ display: 'contents' }}>
              <motion.span
                className="btn-primary"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                role="button"
                tabIndex={0}
                aria-label="View my projects"
                style={{ minWidth: '150px', justifyContent: 'center' }}
              >
                View Projects
                <FiArrowDown size={15} />
              </motion.span>
            </Link>

            <motion.a
              href={personal.resumeUrl}
              className="btn-secondary"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              download
              aria-label="Download my resume"
              style={{ minWidth: '150px', justifyContent: 'center' }}
            >
              Download Resume
              <FiDownload size={15} />
            </motion.a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            variants={fadeUp}
            style={{
              display: 'flex',
              gap: '10px',
              alignItems: 'center',
              flexWrap: 'wrap',
            }}
          >
            <SocialBtn href={socialLinks.github} icon={FiGithub} label="GitHub profile" />
            <SocialBtn href={socialLinks.linkedin} icon={FiLinkedin} label="LinkedIn profile" />
            <SocialBtn href={socialLinks.email} icon={FiMail} label="Send me an email" />

            <span
              aria-hidden="true"
              style={{
                marginLeft: '6px',
                height: '1px',
                width: '40px',
                background: 'linear-gradient(90deg, rgba(148,163,184,0.4), transparent)',
                flexShrink: 0,
              }}
            />
            <span
              style={{
                color: '#64748b',
                fontSize: 'clamp(0.72rem, 1.5vw, 0.82rem)',
                fontFamily: "'Fira Code', monospace",
              }}
            >
              let's connect
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Scroll Indicator ─────────────────────────────── */}
      <motion.div

        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          position: 'absolute',
          bottom: '28px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
        }}

        aria-hidden="true"
      >
        <span style={{ color: '#64748b', fontSize: '0.72rem', letterSpacing: '0.15em' }}>
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiArrowDown size={16} color="#22d3ee" />
        </motion.div>
      </motion.div>
    </section>
  );
}
