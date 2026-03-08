import React from 'react';
import menuramazani from '../images/menuramazani.jpeg';

const styles = {
  section: {
    id: 'ramazani',
    padding: 'clamp(40px, 10vw, 100px) clamp(16px, 5vw, 60px)',
    background: 'radial-gradient(circle at top center, rgba(201,168,76,0.08), transparent 28%), #0d0d0d',
    textAlign: 'center',
  },
  label: {
    color: '#c9a84c',
    letterSpacing: '5px',
    fontSize: '11px',
    textTransform: 'uppercase',
    fontWeight: 700,
    marginBottom: '14px',
  },
  heading: {
    fontSize: 'clamp(32px, 4vw, 52px)',
    marginBottom: '12px',
    color: '#f5f0e8',
    fontFamily: "'Playfair Display', serif",
  },
  divider: {
    width: '60px',
    height: '2px',
    background: '#c9a84c',
    margin: '0 auto 40px',
  },
  imageContainer: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '0 clamp(8px, 2vw, 16px)',
    borderRadius: '28px',
    overflow: 'hidden',
    border: '1px solid rgba(201,168,76,0.18)',
    boxShadow: '0 32px 70px rgba(0,0,0,0.28)',
  },
  image: {
    width: '100%',
    height: 'auto',
    display: 'block',
  },
};

export default function Ramazani() {
  return (
    <section id="ramazani" style={styles.section}>
      <p style={styles.label}>✦ Oferta Speciale ✦</p>
      <h2 style={styles.heading}>Menuja e Ramazanit</h2>
      <div style={styles.divider} />
      <div style={styles.imageContainer}>
        <img src={menuramazani} alt="Menuja e Ramazanit" style={styles.image} />
      </div>
    </section>
  );
}
