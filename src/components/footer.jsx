import React from 'react';

const styles = {
  footer: {
    background: 'linear-gradient(180deg, #0a0a0a 0%, #080808 100%)',
    borderTop: '1px solid rgba(201,168,76,0.12)',
    padding: 'clamp(24px, 5vw, 60px) clamp(16px, 5vw, 60px) clamp(15px, 3vw, 30px)',
  },
  top: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 'clamp(20px, 4vw, 40px)',
    marginBottom: 'clamp(30px, 5vw, 48px)',
  },
  logo: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 'clamp(22px, 4vw, 28px)',
    color: '#c9a84c',
    letterSpacing: '4px',
    marginBottom: '14px',
  },
  tagline: { color: '#7f766b', fontSize: '13px', letterSpacing: '1px', maxWidth: '260px', lineHeight: 1.7 },
  colTitle: { color: '#c9a84c', fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', fontWeight: 700, marginBottom: '18px' },
  colLink: { display: 'block', color: '#8d8378', fontSize: '13px', marginBottom: '10px', textDecoration: 'none', letterSpacing: '1px', transition: 'color 0.3s', cursor: 'pointer' },
  bottom: {
    borderTop: '1px solid #1a1a1a',
    paddingTop: 'clamp(16px, 3vw, 24px)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 'clamp(12px, 2vw, 20px)',
  },
  copyright: { color: '#6c645b', fontSize: '12px', letterSpacing: '1px' },
  social: { display: 'flex', gap: '20px' },
  socialLink: { color: '#8d8378', fontSize: '20px', cursor: 'pointer', textDecoration: 'none', transition: 'color 0.3s' },
};

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.top}>
        <div>
          <div style={styles.logo}>Restaurant Royal</div>
          <div style={styles.tagline}>Secila pjate e punuar me pasion dhe përkushtim.</div>
        </div>
        <div>
          <div style={styles.colTitle}>Navigate</div>
          {['About', 'Menu', 'Ramazani', 'Reservations', 'Contact'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} style={styles.colLink}>{link}</a>
          ))}
        </div>
        <div>
          <div style={styles.colTitle}>Orari</div>
          {['Mon – Fri: 12:00 – 22:00', 'Saturday: 11:00 – 23:00', 'Sunday: 11:00 – 22:00'].map(h => (
            <div key={h} style={{ ...styles.colLink, cursor: 'default' }}>{h}</div>
          ))}
        </div>
        <div>
          <div style={styles.colTitle}>Contact</div>
          {['14 Rue de la Paix, Paris', '+1 (800) 555-MAISON', 'hello@lamaison.com'].map(c => (
            <div key={c} style={{ ...styles.colLink, cursor: 'default' }}>{c}</div>
          ))}
        </div>
      </div>
      <div style={styles.bottom}>
        <div style={styles.copyright}>© 2026 Made by Edi Nebiu. All rights reserved.</div>
        <div style={styles.social}>
          <a href="#" style={styles.socialLink} title="Instagram">📷</a>
          <a href="#" style={styles.socialLink} title="Facebook">📘</a>
          <a href="#" style={styles.socialLink} title="Twitter">🐦</a>
        </div>
      </div>
    </footer>
  );
} 