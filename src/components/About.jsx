import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { personal } from '../data/index.js';

/* ── Stat Card ──────────────────────────────────────────── */
function StatCard({ value, label, delay, color = '#22d3ee' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        padding: 'clamp(18px, 4vw, 28px) 16px',
        borderRadius: '16px',
        background: 'rgba(10, 22, 40, 0.6)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(99,179,237,0.12)',
        textAlign: 'center',
        minWidth: 0,           /* prevent overflow in tight grids */
      }}
    >
      <div
        style={{
          fontSize: 'clamp(1.4rem, 4vw, 2rem)',
          fontWeight: 800,
          color: color,
          lineHeight: 1,
          letterSpacing: '-0.02em',
          wordBreak: 'break-word',
        }}
      >
        {value}
      </div>
      <div
        style={{
          color: '#94a3b8',
          fontSize: 'clamp(0.72rem, 1.8vw, 0.82rem)',
          fontWeight: 500,
          wordBreak: 'break-word',
        }}
      >
        {label}
      </div>
    </motion.div>
  );
}

/* ── About ──────────────────────────────────────────────── */
export default function About() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const textVariants = {
    hidden:  { x: -40, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  const gridVariants = {
    hidden:  { x: 40, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.7, ease: 'easeOut', delay: 0.2 } },
  };

  return (
    <section
      id="about"
      aria-label="About me section"
      className="section-wrapper"
      style={{ background: 'linear-gradient(180deg, transparent, rgba(10,22,40,0.5), transparent)' }}
    >
      <div className="container" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(40px, 7vw, 70px)' }}
        >
          <p className="section-tag">Get to know me</p>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        {/* Two-column Layout */}
        <div
          style={{
            display: 'grid',
            /* Single column on mobile, two columns at ≥640px */
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: 'clamp(36px, 6vw, 64px)',
            alignItems: 'center',
          }}
        >
          {/* ── Left — Text ─────────────────────────────── */}
          <motion.div
            variants={textVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <h3
              style={{
                fontSize: 'clamp(1.2rem, 3vw, 1.9rem)',
                fontWeight: 800,
                marginBottom: '18px',
                lineHeight: 1.3,
                color: '#22d3ee',
              }}
            >
              {personal.title}
            </h3>

            {personal.bio.map((paragraph, i) => (
              <p
                key={i}
                style={{
                  color: '#94a3b8',
                  lineHeight: 1.9,
                  marginBottom: '14px',
                  fontSize: 'clamp(0.875rem, 2vw, 0.97rem)',
                }}
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* ── Right — 2×2 Stat Grid ───────────────────── */}
          <motion.div
            variants={gridVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 'clamp(10px, 2vw, 16px)',
            }}
          >
            <StatCard value="6 months" label="Experience"   delay={0.1} color="#22d3ee" />
            <StatCard value="4+"       label="Projects Built" delay={0.2} color="#22d3ee" />
            <StatCard value="React"    label="Frontend Dev"   delay={0.3} color="#a78bfa" />
            <StatCard value="Python"   label="Backend Dev"    delay={0.4} color="#a78bfa" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
