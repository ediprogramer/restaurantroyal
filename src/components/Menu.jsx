import React, { useState } from 'react';

const menuData = {
  Parahaje: [
    { name: 'Djath i bardhe', desc: 'Sauternes jelly, brioche toast, micro herbs', price: '4.00' },
    { name: 'Djath mix', desc: 'Avocado mousse, sesame oil, crispy wontons', price: '4.00' },
    { name: 'Pomfrit', desc: 'Heirloom tomatoes, basil oil, aged balsamic', price: '1.50' },
    { name: 'Pomfrita me djath', desc: 'Sauternes jelly, brioche toast, micro herbs', price: '2.00' },
  
  ],
  Sallata: [
    { name: 'Sallate e perzier', desc: 'Truffle jus, pomme purée, seasonal greens', price: '2.00' },
    { name: 'Sallate jeshile', desc: 'Saffron beurre blanc, fennel, capers', price: '2.00' },
    { name: 'Sallate shope', desc: 'Cherry gastrique, celeriac, wild mushrooms', price: '2.50' },
    { name: 'Sallate greke', desc: 'Truffle jus, pomme purée, seasonal greens', price: '2.50' },
    { name: 'Sallate lakre', desc: 'Saffron beurre blanc, fennel, capers', price: '1.50' },
    { name: 'Sallate pule', desc: 'Cherry gastrique, celeriac, wild mushrooms', price: '4.00' },
    { name: 'Sallate tuna', desc: 'Cherry gastrique, celeriac, wild mushrooms', price: '5.00' },
  ],
  Pizza: [
    { name: 'Crème Brûlée', desc: 'Madagascar vanilla, caramelized sugar', price: '$14' },
    { name: 'Chocolate Fondant', desc: 'Valrhona 70%, vanilla ice cream, praline', price: '$16' },
    { name: 'Tarte Tatin', desc: 'Caramelized apple, crème fraîche, calvados', price: '$15' },
  ],
  Hamburger: [
    { name: 'Crème Brûlée', desc: 'Madagascar vanilla, caramelized sugar', price: '$14' },
    { name: 'Chocolate Fondant', desc: 'Valrhona 70%, vanilla ice cream, praline', price: '$16' },
    { name: 'Tarte Tatin', desc: 'Caramelized apple, crème fraîche, calvados', price: '$15' },
  ],
  Mishrat: [
    { name: 'Crème Brûlée', desc: 'Madagascar vanilla, caramelized sugar', price: '$14' },
    { name: 'Chocolate Fondant', desc: 'Valrhona 70%, vanilla ice cream, praline', price: '$16' },
    { name: 'Tarte Tatin', desc: 'Caramelized apple, crème fraîche, calvados', price: '$15' },
  ],
  Skara: [
    { name: 'Crème Brûlée', desc: 'Madagascar vanilla, caramelized sugar', price: '$14' },
    { name: 'Chocolate Fondant', desc: 'Valrhona 70%, vanilla ice cream, praline', price: '$16' },
    { name: 'Tarte Tatin', desc: 'Caramelized apple, crème fraîche, calvados', price: '$15' },
  ],
  Gjellrat: [
    { name: 'Crème Brûlée', desc: 'Madagascar vanilla, caramelized sugar', price: '$14' },
    { name: 'Chocolate Fondant', desc: 'Valrhona 70%, vanilla ice cream, praline', price: '$16' },
    { name: 'Tarte Tatin', desc: 'Caramelized apple, crème fraîche, calvados', price: '$15' },
  ],
};

const categories = Object.keys(menuData);

const styles = {
  section: {
    padding: 'clamp(40px, 10vw, 100px) clamp(16px, 5vw, 60px)',
    background: 'linear-gradient(180deg, #0d0d0d 0%, #121212 100%)',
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
  },
  divider: {
    width: '60px',
    height: '2px',
    background: '#c9a84c',
    margin: '0 auto 40px',
  },
  tabs: {
    display: 'flex',
    justifyContent: 'center',
    gap: 'clamp(6px, 2vw, 10px)',
    marginBottom: 'clamp(30px, 5vw, 50px)',
    flexWrap: 'wrap',
  },
  tab: (active) => ({
    padding: 'clamp(8px, 1.5vw, 10px) clamp(16px, 3vw, 30px)',
    background: active ? 'linear-gradient(135deg, #d8bc67, #b88d2c)' : 'rgba(255,255,255,0.02)',
    color: active ? '#0d0d0d' : '#c9a84c',
    border: '1px solid rgba(201,168,76,0.34)',
    borderRadius: '999px',
    cursor: 'pointer',
    fontSize: 'clamp(10px, 1.5vw, 12px)',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    fontWeight: 700,
    fontFamily: "'Lato', sans-serif",
    transition: 'all 0.3s',
  }),
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: 'clamp(16px, 3vw, 24px)',
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '0 clamp(8px, 2vw, 16px)',
  },
  card: {
    background: 'linear-gradient(180deg, rgba(26,26,26,0.95), rgba(19,19,19,0.95))',
    border: '1px solid rgba(201,168,76,0.1)',
    padding: 'clamp(16px, 3vw, 32px)',
    textAlign: 'left',
    borderRadius: '24px',
    boxShadow: '0 18px 40px rgba(0,0,0,0.16)',
    transition: 'border-color 0.3s, transform 0.3s',
    cursor: 'default',
  },
  cardTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '12px',
  },
  itemName: {
    fontSize: '18px',
    fontFamily: "'Playfair Display', serif",
    color: '#f5f0e8',
    flex: 1,
    paddingRight: '16px',
  },
  price: {
    color: '#c9a84c',
    fontWeight: 700,
    fontSize: '16px',
    whiteSpace: 'nowrap',
  },
  desc: {
    color: '#7a7268',
    fontSize: '13px',
    lineHeight: 1.7,
  },
  dot: {
    width: '30px',
    height: '1px',
    background: '#c9a84c33',
    margin: '16px 0',
  },
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Parahaje');
  const [hovered, setHovered] = useState(null);

  return (
    <section id="menu" style={styles.section}>
      <p style={styles.label}>Ofertat tona</p>
      <h2 style={styles.heading}>The Menu</h2>
      <div style={styles.divider} />
      <div style={styles.tabs}>
        {categories.map((cat) => (
          <button
            key={cat}
            style={styles.tab(activeCategory === cat)}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div style={styles.grid}>
        {menuData[activeCategory].map((item, i) => (
          <div
            key={i}
            style={{
              ...styles.card,
              borderColor: hovered === `${activeCategory}-${i}` ? '#c9a84c' : 'rgba(201,168,76,0.1)',
              transform: hovered === `${activeCategory}-${i}` ? 'translateY(-6px)' : 'none',
              boxShadow: hovered === `${activeCategory}-${i}` ? '0 20px 44px rgba(0,0,0,0.28)' : styles.card.boxShadow,
            }}
            onMouseEnter={() => setHovered(`${activeCategory}-${i}`)}
            onMouseLeave={() => setHovered(null)}
          >
            <div style={styles.cardTop}>
              <div style={styles.itemName}>{item.name}</div>
              <div style={styles.price}>{item.price}</div>
            </div>
            <div style={styles.dot} />
            <p style={styles.desc}>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}