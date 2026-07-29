import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiSend, FiCheck } from 'react-icons/fi';
import { socialLinks } from '../data/index.js';

/* ── Contact Info Card ──────────────────────────────────── */
function ContactInfoCard({ icon: Icon, label, value, href, delay }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ x: 5 }}
      aria-label={`${label}: ${value}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        padding: 'clamp(13px, 2.5vw, 18px) clamp(14px, 2.5vw, 20px)',
        borderRadius: '14px',
        background: 'rgba(10,22,40,0.6)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(99,179,237,0.1)',
        textDecoration: 'none',
        transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
        color: 'inherit',
        minWidth: 0,        /* prevent text overflow */
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(34,211,238,0.35)';
        e.currentTarget.style.boxShadow   = '0 0 20px rgba(34,211,238,0.08)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(99,179,237,0.1)';
        e.currentTarget.style.boxShadow   = 'none';
      }}
    >
      <span
        style={{
          width: '42px',
          height: '42px',
          borderRadius: '11px',
          background: 'rgba(34,211,238,0.08)',
          border: '1.5px solid rgba(34,211,238,0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#22d3ee',
          flexShrink: 0,
          fontSize: '1.1rem',
        }}
      >
        <Icon />
      </span>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            color: '#64748b',
            fontSize: '0.72rem',
            marginBottom: '2px',
          }}
        >
          {label}
        </div>
        <div
          style={{
            color: '#e2e8f0',
            fontWeight: 600,
            fontSize: 'clamp(0.78rem, 1.8vw, 0.9rem)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {value}
        </div>
      </div>
    </motion.a>
  );
}

/* ── Contact Section ────────────────────────────────────── */
export default function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    }, 1500);
  };

  const isSubmitting = status === 'sending';
  const isSent       = status === 'sent';

  return (
    <section
      id="contact"
      aria-label="Contact section"
      className="section-wrapper"
      style={{
        background: 'linear-gradient(180deg, transparent, rgba(10,22,40,0.6))',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Glow orb */}
      <div
        aria-hidden="true"
        className="glow-orb"
        style={{
          width: 'clamp(200px, 40vw, 450px)',
          height: 'clamp(200px, 40vw, 450px)',
          background: 'radial-gradient(circle, rgba(34,211,238,0.09) 0%, transparent 70%)',
          top: '-80px',
          right: '-40px',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(36px, 6vw, 60px)' }}
        >
          <p className="section-tag">Let's talk</p>
          <h2 className="section-title">
            Get in <span className="gradient-text">Touch</span>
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
            Have a project in mind, a question, or just want to say hello?
            My inbox is always open.
          </p>
        </motion.div>

        {/* Two-column layout:
            — mobile: single column (info then form)
            — tablet+: side by side                  */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))',
            gap: 'clamp(28px, 5vw, 50px)',
            alignItems: 'start',
          }}
        >
          {/* ── Left — Info ──────────────────────────────── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{
                fontSize: 'clamp(1.1rem, 2.5vw, 1.3rem)',
                fontWeight: 700,
                marginBottom: '6px',
                color: '#e2e8f0',
              }}
            >
              Reach me via
            </motion.h3>

            <ContactInfoCard
              icon={FiMail}
              label="Email"
              value="sanjaykumar.dev72@gmail.com"
              href={socialLinks.email}
              delay={0.1}
            />
            <ContactInfoCard
              icon={FiLinkedin}
              label="LinkedIn"
              value="linkedin.com/in/sanjaykumar-tech-dev/"
              href={socialLinks.linkedin}
              delay={0.2}
            />
            <ContactInfoCard
              icon={FiGithub}
              label="GitHub"
              value="github.com/sanjay-tech-dev"
              href={socialLinks.github}
              delay={0.3}
            />

            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '13px 16px',
                borderRadius: '12px',
                background: 'rgba(40, 200, 64, 0.05)',
                border: '1px solid rgba(40, 200, 64, 0.18)',
                marginTop: '6px',
              }}
            >
              <span
                style={{
                  width: '9px',
                  height: '9px',
                  borderRadius: '50%',
                  background: '#28c840',
                  boxShadow: '0 0 8px rgba(40,200,64,0.6)',
                  flexShrink: 0,
                }}
              />
              <span style={{ color: '#94a3b8', fontSize: 'clamp(0.78rem, 1.8vw, 0.875rem)' }}>
                Currently{' '}
                <strong style={{ color: '#28c840' }}>available</strong>
                {' '}for new opportunities
              </span>
            </motion.div>
          </div>

          {/* ── Right — Form ─────────────────────────────── */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="glass"
            style={{
              borderRadius: '20px',
              padding: 'clamp(20px, 4vw, 36px)',
              border: '1px solid rgba(99,179,237,0.12)',
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
            }}
            aria-label="Contact form"
            noValidate
          >
            {/* Name */}
            <div>
              <label
                htmlFor="contact-name"
                style={{
                  display: 'block',
                  color: '#94a3b8',
                  fontSize: '0.83rem',
                  marginBottom: '8px',
                  fontWeight: 500,
                }}
              >
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="form-input"
                required
                autoComplete="name"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="contact-email"
                style={{
                  display: 'block',
                  color: '#94a3b8',
                  fontSize: '0.83rem',
                  marginBottom: '8px',
                  fontWeight: 500,
                }}
              >
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="form-input"
                required
                autoComplete="email"
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="contact-message"
                style={{
                  display: 'block',
                  color: '#94a3b8',
                  fontSize: '0.83rem',
                  marginBottom: '8px',
                  fontWeight: 500,
                }}
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project…"
                className="form-input"
                required
                style={{ resize: 'vertical', minHeight: '120px' }}
              />
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              whileHover={!isSubmitting && !isSent ? { scale: 1.02 } : {}}
              whileTap={!isSubmitting && !isSent ? { scale: 0.97 } : {}}
              disabled={isSubmitting || isSent}
              aria-label={
                isSent ? 'Message sent' : isSubmitting ? 'Sending message' : 'Send message'
              }
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '14px',
                borderRadius: '10px',
                border: 'none',
                cursor: isSubmitting || isSent ? 'not-allowed' : 'pointer',
                fontWeight: 700,
                fontSize: '0.95rem',
                transition: 'all 0.3s ease',
                background: isSent
                  ? 'linear-gradient(135deg, #28c840, #22d3ee)'
                  : 'linear-gradient(135deg, #22d3ee, #a78bfa)',
                color: '#fff',
                boxShadow: isSent
                  ? '0 0 25px rgba(40,200,64,0.35)'
                  : '0 0 20px rgba(34,211,238,0.3)',
                opacity: isSubmitting ? 0.8 : 1,
              }}
            >
              {isSent ? (
                <>
                  <FiCheck size={18} />
                  Message Sent!
                </>
              ) : isSubmitting ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      border: '2px solid rgba(255,255,255,0.3)',
                      borderTopColor: '#fff',
                    }}
                  />
                  Sending…
                </>
              ) : (
                <>
                  <FiSend size={16} />
                  Send Message
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
