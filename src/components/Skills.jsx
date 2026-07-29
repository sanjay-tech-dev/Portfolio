import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt } from 'react-icons/fa';
import {
  FaReact, FaPython, FaGitAlt, FaVuejs, FaDatabase
} from 'react-icons/fa';
import {
  SiFastapi, SiJavascript, SiPrimeng,
} from 'react-icons/si';
import { skills } from '../data/index.js';

/* ── Icon Map ───────────────────────────────────────────── */
const iconMap = {
  react:    { Icon: FaReact,      color: '#61DAFB' },
  js:       { Icon: SiJavascript, color: '#F7DF1E' },
  python:   { Icon: FaPython,     color: '#3776AB' },
  fastapi:  { Icon: SiFastapi,    color: '#009688' },
  sql:      { Icon: FaDatabase,   color: '#336791' },
  git:      { Icon: FaGitAlt,     color: '#F05032' },
  vue:      { Icon: FaVuejs,      color: '#42B883' },
  primevue: { Icon: SiPrimeng,    color: '#41B883' },
  html: { Icon: FaHtml5, color: '#E34F26' },
  css:  { Icon: FaCss3Alt, color: '#1572B6' },
  

};

/* ── Skill Card ─────────────────────────────────────────── */
function SkillCard({ skill, index }) {
  const { Icon, color } = iconMap[skill.icon] || { Icon: FaDatabase, color: '#fff' };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.07, duration: 0.55, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="glass skill-card"
      style={{
        borderRadius: '18px',
        padding: 'clamp(18px, 3vw, 28px) clamp(14px, 2.5vw, 22px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '14px',
        textAlign: 'center',
        cursor: 'default',
        border: '1px solid rgba(99,179,237,0.1)',
        minWidth: 0,
      }}
    >
      {/* Icon Glow Ring */}
      <motion.div
        whileHover={{ scale: 1.15, rotate: 5 }}
        transition={{ type: 'spring', stiffness: 300 }}
        style={{
          width:        'clamp(56px, 8vw, 72px)',
          height:       'clamp(56px, 8vw, 72px)',
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `linear-gradient(135deg, ${color}18, ${color}0a)`,
          border:    `1.5px solid ${color}30`,
          boxShadow: `0 0 20px ${color}20`,
          fontSize:  'clamp(1.6rem, 3.5vw, 2rem)',
          color:     color,
          flexShrink: 0,
        }}
      >
        <Icon />
      </motion.div>

      {/* Name */}
      <h3
        style={{
          fontWeight: 700,
          fontSize: 'clamp(0.875rem, 2vw, 1rem)',
          color: '#e2e8f0',
          letterSpacing: '-0.01em',
        }}
      >
        {skill.name}
      </h3>

      {/* Description */}
      <p
        style={{
          color: '#64748b',
          fontSize: 'clamp(0.72rem, 1.5vw, 0.8rem)',
          lineHeight: 1.6,
        }}
      >
        {skill.description}
      </p>

      {/* Skill level bar (decorative) */}
      <div
        style={{
          width: '100%',
          height: '3px',
          background: 'rgba(99,179,237,0.08)',
          borderRadius: '2px',
          overflow: 'hidden',
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: '85%' }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.07 + 0.3, duration: 0.8, ease: 'easeOut' }}
          style={{
            height: '100%',
            background: `linear-gradient(90deg, ${color}, ${color}80)`,
            borderRadius: '2px',
          }}
        />
      </div>
    </motion.div>
  );
}

/* ── Skills Section ─────────────────────────────────────── */
export default function Skills() {
  return (
    <section
      id="skills"
      aria-label="Skills section"
      className="section-wrapper grid-bg"
      style={{ background: 'rgba(10,22,40,0.3)' }}
    >
      {/* Decorative orb */}
      <div
        aria-hidden="true"
        className="glow-orb"
        style={{
          width: 'clamp(200px, 40vw, 400px)',
          height: 'clamp(200px, 40vw, 400px)',
          background: 'radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%,-50%)',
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
          <p className="section-tag">What I work with</p>
          <h2 className="section-title">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p
            style={{
              color: '#64748b',
              marginTop: '14px',
              fontSize: 'clamp(0.875rem, 2vw, 1rem)',
              maxWidth: '460px',
              margin: '14px auto 0',
            }}
          >
            A curated set of technologies I use to build fast, scalable, and
            beautiful applications.
          </p>
        </motion.div>

        {/* Skills Grid
            — xs (320–479): 2 columns
            — sm (480–767): 3 columns
            — md+:          auto-fill ≥150px  */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(130px, 20vw, 200px), 1fr))',
            gap: 'clamp(12px, 2vw, 20px)',
          }}
        >
          {skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
