import React, { useState } from 'react';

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
    fontSize: 'clamp(32px, 4vw, 48px)',
    color: '#f5f0e8',
    marginBottom: '12px',
  },
  divider: {
    width: '60px',
    height: '2px',
    background: '#c9a84c',
    margin: '0 auto 50px',
  },
  cardsRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: 'clamp(16px, 3vw, 30px)',
    flexWrap: 'wrap',
    marginBottom: 'clamp(40px, 8vw, 60px)',
  },
  card: {
    background: 'linear-gradient(180deg, rgba(22,22,22,0.96), rgba(17,17,17,0.96))',
    border: '1px solid rgba(201,168,76,0.1)',
    padding: 'clamp(20px, 4vw, 36px) clamp(20px, 4vw, 40px)',
    minWidth: '180px',
    textAlign: 'center',
    flex: '1 1 150px',
    maxWidth: 'clamp(180px, 30vw, 240px)',
    borderRadius: '22px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.16)',
  },
  cardIcon: { fontSize: '28px', marginBottom: '14px' },
  cardTitle: { color: '#c9a84c', fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '10px', fontWeight: 700 },
  cardText: { color: '#7a7268', fontSize: '14px', lineHeight: 1.7 },
  form: {
    maxWidth: '700px',
    margin: '0 auto',
    background: 'linear-gradient(180deg, rgba(22,22,22,0.96), rgba(17,17,17,0.96))',
    padding: 'clamp(24px, 5vw, 48px)',
    border: '1px solid rgba(201,168,76,0.12)',
    textAlign: 'left',
    borderRadius: '26px',
    boxShadow: '0 28px 60px rgba(0,0,0,0.2)',
  },
  row: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'clamp(12px, 2vw, 18px)' },
  input: (focused) => ({
    width: '100%',
    padding: '14px 18px',
    background: '#1a1a1a',
    border: `1px solid ${focused ? '#c9a84c' : '#2a2a2a'}`,
    borderRadius: '16px',
    color: '#f5f0e8',
    fontSize: '14px',
    fontFamily: "'Lato', sans-serif",
    outline: 'none',
    marginBottom: '18px',
    transition: 'border-color 0.3s',
  }),
  btn: {
    padding: '16px 48px',
    background: 'linear-gradient(135deg, #d8bc67, #b88d2c)',
    color: '#0d0d0d',
    border: 'none',
    borderRadius: '999px',
    fontFamily: "'Lato', sans-serif",
    fontWeight: 700,
    fontSize: '12px',
    letterSpacing: '3px',
    textTransform: 'uppercase',
    cursor: 'pointer',
  },
  sent: {
    color: '#c9a84c',
    fontFamily: "'Playfair Display', serif",
    fontSize: '20px',
    textAlign: 'center',
    padding: '20px',
  },
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [focused, setFocused] = useState(null);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <section id="contact" style={styles.section}>
      <p style={styles.label}>Get In Touch</p>
      <h2 style={styles.heading}>Contact Us</h2>
      <div style={styles.divider} />
      <div style={styles.cardsRow}>
        {[
          ['📍', 'Location', 'Bellobrad, Opoje'],
          ['📞', 'Phone', '+385 45 123 456\nMon–Sun 10am–10pm'],
          ['✉️', 'Email', 'hello@restaurantroyal.com\ninfo@restaurantroyal.com'],
          ['🕐', 'Hours', 'Mon–Fri: 12–10pm\nSat–Sun: 11am–11pm'],
        ].map(([icon, title, text]) => (
          <div key={title} style={styles.card}>
            <div style={styles.cardIcon}>{icon}</div>
            <div style={styles.cardTitle}>{title}</div>
            <div style={styles.cardText}>{text}</div>
          </div>
        ))}
      </div>
      <div style={styles.form}>
        {sent ? (
          <div style={styles.sent}>✦ Message received! We'll be in touch soon.</div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={styles.row}>
              <input name="name" placeholder="Your Name" required value={form.name} onChange={handleChange} style={styles.input(focused === 'name')} onFocus={() => setFocused('name')} onBlur={() => setFocused(null)} />
              <input name="email" type="email" placeholder="Your Email" required value={form.email} onChange={handleChange} style={styles.input(focused === 'email')} onFocus={() => setFocused('email')} onBlur={() => setFocused(null)} />
            </div>
            <textarea name="message" placeholder="Your message..." rows={5} required value={form.message} onChange={handleChange} style={{ ...styles.input(focused === 'message'), resize: 'vertical', marginBottom: '24px' }} onFocus={() => setFocused('message')} onBlur={() => setFocused(null)} />
            <button type="submit" style={styles.btn}>Send Message</button>
          </form>
        )}
      </div>
    </section>
  );
}