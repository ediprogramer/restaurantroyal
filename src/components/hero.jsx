import React from 'react';

const styles = {
  section: {
    id: 'hero',
    minHeight: '100vh',
    background: `linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.4) 50%, rgba(13,13,13,1) 100%),
      url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600') center/cover no-repeat`,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: 'clamp(80px, 20vw, 100px) clamp(16px, 5vw, 60px) clamp(40px, 15vw, 60px)',
  },
  panel: {
    width: 'min(760px, 100%)',
    padding: 'clamp(28px, 6vw, 48px)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '28px',
    background: 'linear-gradient(180deg, rgba(12,12,12,0.66), rgba(12,12,12,0.36))',
  
    boxShadow: '0 35px 80px rgba(0,0,0,0.36)',
  },
  tagline: {
    color: '#c9a84c',
    letterSpacing: 'clamp(3px, 1vw, 6px)',
    fontSize: 'clamp(10px, 2vw, 12px)',
    textTransform: 'uppercase',
    marginBottom: 'clamp(12px, 3vw, 20px)',
    fontWeight: 700,
  },
  title: {
    fontSize: 'clamp(36px, 8vw, 90px)',
    fontFamily: "'Playfair Display', serif",
    color: '#fff',
    lineHeight: 1.1,
    marginBottom: 'clamp(16px, 3vw, 24px)',
  },
  subtitle: {
    color: '#d9d0c0',
    fontSize: 'clamp(14px, 2.5vw, 17px)',
    fontWeight: 300,
    letterSpacing: '1px',
    maxWidth: '620px',
    marginBottom: 'clamp(24px, 5vw, 44px)',
    lineHeight: 1.8,
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  btnWrapper: {
    display: 'flex',
    gap: 'clamp(12px, 3vw, 20px)',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  btnPrimary: {
    padding: 'clamp(12px, 2.5vw, 15px) clamp(24px, 5vw, 42px)',
    background: 'linear-gradient(135deg, #d8bc67, #b88d2c)',
    color: '#0d0d0d',
    border: 'none',
    borderRadius: '999px',
    fontFamily: "'Lato', sans-serif",
    fontWeight: 700,
    fontSize: 'clamp(10px, 1.5vw, 12px)',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    cursor: 'pointer',
    textDecoration: 'none',
    boxShadow: '0 18px 40px rgba(184,141,44,0.24)',
    transition: 'transform 0.3s, box-shadow 0.3s',
  },
  btnSecondary: {
    padding: 'clamp(12px, 2.5vw, 15px) clamp(24px, 5vw, 42px)',
    background: 'rgba(255,255,255,0.03)',
    color: '#f5f0e8',
    border: '1px solid #c9a84c',
    borderRadius: '999px',
    fontFamily: "'Lato', sans-serif",
    fontWeight: 700,
    fontSize: 'clamp(10px, 1.5vw, 12px)',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'all 0.3s',
  },
};

export default function Hero() {
  return (
    <section id="hero" style={styles.section}>
      <div style={styles.panel}>
        <p style={styles.tagline}>✦ Fine Dining Experience ✦</p>
        <h1 style={styles.title}>
          Restaurant<br />Royal
        </h1>
        <p style={styles.subtitle}>
          Ku secila kafshatë, zbuloni një simfoni shijesh të përgatitura me pasion dhe përkushtim. Rezervoni tani për një udhëtim kulinar që do të mbetet në mendjen tuaj.
        </p>
        <div style={styles.btnWrapper}>
          <a href="#ramazani" style={styles.btnPrimary}>Menuja e Ramazanit</a>
          <a href="#menu" style={styles.btnSecondary}>Shiko Menun Tone</a>
        </div>
      </div>
    </section>
  );
}