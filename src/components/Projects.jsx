import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { projects } from '../data/index.js';

/* ── Project Placeholder Colors ────────────────────────────── */
const placeholderColors = [
  ['#22d3ee', '#a78bfa'],
  ['#a78bfa', '#60a5fa'],
  ['#60a5fa', '#22d3ee'],
];

const projectEmojis = ['🚀', '🤖', '📊'];

/* ── Tech Badge ─────────────────────────────────────────── */
function TechBadge({ label }) {
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '3px 10px',
        borderRadius: '20px',
        fontSize: 'clamp(0.68rem, 1.5vw, 0.75rem)',
        fontWeight: 600,
        background: 'rgba(34,211,238,0.08)',
        border: '1px solid rgba(34,211,238,0.18)',
        color: '#22d3ee',
        letterSpacing: '0.02em',
        fontFamily: "'Fira Code', monospace",
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </span>
  );
}

/* ── Project Card ───────────────────────────────────────── */
function ProjectCard({ project, index }) {
  const [colorA, colorB] = placeholderColors[index % placeholderColors.length];
  const emoji            = projectEmojis[index % projectEmojis.length];

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: 'easeOut' }}
      className="glass project-card"
      style={{
        borderRadius: '20px',
        overflow: 'hidden',
        border: '1px solid rgba(99,179,237,0.1)',
        display: 'flex',
        flexDirection: 'column',
      }}
      aria-label={`Project: ${project.title}`}
    >
      {/* ── Project Visual ──────────────────────────────── */}
      <div
        style={{
          position: 'relative',
          height: 'clamp(160px, 22vw, 210px)',
          background: `linear-gradient(135deg, ${colorA}20, ${colorB}20)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
        aria-hidden="true"
      >
        {/* Animated grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(${colorA}10 1px, transparent 1px),
              linear-gradient(90deg, ${colorA}10 1px, transparent 1px)
            `,
            backgroundSize: '28px 28px',
          }}
        />

        {/* Center glow + emoji */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            width: 'clamp(72px, 12vw, 90px)',
            height: 'clamp(72px, 12vw, 90px)',
            borderRadius: '20px',
            background: `linear-gradient(135deg, ${colorA}30, ${colorB}30)`,
            border: `2px solid ${colorA}40`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 'clamp(2rem, 4vw, 2.8rem)',
            boxShadow: `0 0 40px ${colorA}30`,
          }}
        >
          {emoji}
        </div>

        {/* Featured badge */}
        {project.featured && (
          <div
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              background: `linear-gradient(135deg, ${colorA}, ${colorB})`,
              color: '#fff',
              fontSize: '0.68rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              padding: '3px 9px',
              borderRadius: '20px',
            }}
          >
            FEATURED
          </div>
        )}
      </div>

      {/* ── Content ──────────────────────────────────────── */}
      <div
        style={{
          padding: 'clamp(16px, 3vw, 24px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          flex: 1,
        }}
      >
        <h3
          style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.15rem)',
            fontWeight: 800,
            color: '#e2e8f0',
            lineHeight: 1.3,
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            color: '#94a3b8',
            fontSize: 'clamp(0.82rem, 1.8vw, 0.875rem)',
            lineHeight: 1.75,
            flex: 1,
          }}
        >
          {project.description}
        </p>

        {/* Tech stack */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {project.tech.map((t) => (
            <TechBadge key={t} label={t} />
          ))}
        </div>

        {/* Action buttons */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            paddingTop: '8px',
            borderTop: '1px solid rgba(99,179,237,0.08)',
          }}
        >
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary"
            style={{
              flex: 1,
              justifyContent: 'center',
              padding: '9px 12px',
              fontSize: 'clamp(0.75rem, 1.5vw, 0.82rem)',
            }}
            aria-label={`View live demo of ${project.title}`}
          >
            <FiExternalLink size={13} />
            Live Demo
          </motion.a>

          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="btn-secondary"
            style={{
              flex: 1,
              justifyContent: 'center',
              padding: '9px 12px',
              fontSize: 'clamp(0.75rem, 1.5vw, 0.82rem)',
            }}
            aria-label={`View GitHub code for ${project.title}`}
          >
            <FiGithub size={13} />
            GitHub
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Projects Section ───────────────────────────────────── */
export default function Projects() {
  return (
    <section
      id="projects"
      aria-label="Projects section"
      className="section-wrapper"
    >
      <div
        aria-hidden="true"
        className="glow-orb"
        style={{
          width: 'clamp(200px, 40vw, 500px)',
          height: 'clamp(200px, 40vw, 500px)',
          background: 'radial-gradient(circle, rgba(167,139,250,0.1) 0%, transparent 70%)',
          bottom: '0',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(36px, 6vw, 60px)' }}
        >
          <p className="section-tag">What I've built</p>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p
            style={{
              color: '#64748b',
              marginTop: '14px',
              fontSize: 'clamp(0.875rem, 2vw, 1rem)',
              maxWidth: '480px',
              margin: '14px auto 0',
            }}
          >
            A selection of projects that showcase my full-stack capabilities
            and passion for clean, user-centric design.
          </p>
        </motion.div>

        {/* Cards Grid
            — mobile (< 480px): 1 column
            — tablet (480–767px): 1-2 columns
            — laptop+: auto-fill ≥ 280px   */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
            gap: 'clamp(16px, 2.5vw, 24px)',
          }}
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          style={{ textAlign: 'center', marginTop: 'clamp(32px, 5vw, 48px)' }}
        >
          <a
            href="https://github.com/sanjay-tech-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            aria-label="View all projects on GitHub"
            style={{ display: 'inline-flex' }}
          >
            <FiGithub size={15} />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
