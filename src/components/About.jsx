import React from 'react';
const styles = {
  section: {
    padding: 'clamp(40px, 10vw, 100px) clamp(16px, 5vw, 60px)',
    background: 'radial-gradient(circle at top left, rgba(201,168,76,0.08), transparent 30%), #111',
    display: 'flex',
    gap: 'clamp(24px, 5vw, 60px)',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  imgWrapper: {
    flex: '1 1 300px',
    position: 'relative',
    minWidth: '280px',
  },
  img: {
    width: '100%',
    height: 'clamp(300px, 50vw, 500px)',
    objectFit: 'cover',
    display: 'block',
    borderRadius: '26px',
  },
  imgAccent: {
    position: 'absolute',
    top: '-18px',
    left: '-18px',
    width: '100%',
    height: '100%',
    border: '2px solid #c9a84c',
    borderRadius: '26px',
    zIndex: 0,
    pointerEvents: 'none',
  },
  imgInner: {
    position: 'relative',
    zIndex: 1,
  },
  textBlock: {
    flex: '1 1 300px',
    minWidth: '280px',
    padding: 'clamp(12px, 2vw, 20px) 0',
  },
  sectionLabel: {
    color: '#c9a84c',
    letterSpacing: '5px',
    fontSize: '11px',
    textTransform: 'uppercase',
    marginBottom: '16px',
    fontWeight: 700,
  },
  heading: {
    fontSize: 'clamp(32px, 4vw, 52px)',
    lineHeight: 1.2,
    marginBottom: '24px',
    color: '#f5f0e8',
  },
  divider: {
    width: '60px',
    height: '2px',
    background: '#c9a84c',
    marginBottom: '24px',
  },
  text: {
    color: '#b0a898',
    lineHeight: 1.9,
    fontSize: '15px',
    marginBottom: '16px',
    maxWidth: '620px',
  },
  statsRow: {
    display: 'flex',
    gap: 'clamp(20px, 3vw, 40px)',
    marginTop: 'clamp(20px, 5vw, 36px)',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  stat: {
    textAlign: 'center',
    minWidth: '140px',
    padding: '18px 16px',
    border: '1px solid rgba(201,168,76,0.14)',
    borderRadius: '18px',
    background: 'rgba(255,255,255,0.02)',
  },
  statNum: {
    fontSize: '38px',
    color: '#c9a84c',
    fontFamily: "'Playfair Display', serif",
    fontWeight: 700,
  },
  statLabel: {
    color: '#7a7268',
    fontSize: '12px',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    marginTop: '4px',
  },
};

export default function AboutUs() {
  return (
    <section id="about" style={styles.section}>
      <div style={styles.imgWrapper}>
        <div style={styles.imgAccent} />
        <div style={styles.imgInner}>
          <img
          
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800"
            alt="Our Restaurant"
            style={styles.img}
          />
        </div>
      </div>
      <div style={styles.textBlock}>
        <p style={styles.sectionLabel}>Our Story</p>
        <h2 style={styles.heading}>A Passion for Exceptional Cuisine</h2>
        <div style={styles.divider} />
        <p style={styles.text}>
          Founded in 2005, La Maison has been a cornerstone of fine dining in the city. 
          Our philosophy is simple — use the finest locally-sourced ingredients to create 
          dishes that are both timeless and innovative.
        </p>
        <p style={styles.text}>
          Our head chef, Antoine Dubois, brings over 20 years of Michelin-starred 
          experience, guiding a passionate team dedicated to elevating every plate 
          into a work of art.
        </p>
        <div style={styles.statsRow}>
          {[['20+', 'Vite Eksperience'],  ['4.9★', 'Mesatarja e Vlerësimit'], ['50K+', 'Klientë të Lumtur']].map(([num, label]) => (
            <div key={label} style={styles.stat}>
              <div style={styles.statNum}>{num}</div>
              <div style={styles.statLabel}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}