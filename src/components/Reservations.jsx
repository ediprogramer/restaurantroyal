import React, { useState } from 'react';

const inputStyle = {
  width: '100%',
  padding: '14px 18px',
  background: '#1a1a1a',
  border: '1px solid #2a2a2a',
  color: '#f5f0e8',
  fontSize: '14px',
  fontFamily: "'Lato', sans-serif",
  outline: 'none',
  transition: 'border-color 0.3s',
  marginBottom: '18px',
};

const styles = {
  section: {
    padding: 'clamp(40px, 10vw, 100px) clamp(16px, 5vw, 60px)',
    background: 'linear-gradient(180deg, #111 0%, #151515 100%)',
    display: 'flex',
    gap: 'clamp(24px, 5vw, 60px)',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
  },
  left: {
    flex: '1 1 300px',
    minWidth: '280px',
  },
  right: {
    flex: '1 1 340px',
    minWidth: '280px',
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
    color: '#f5f0e8',
    marginBottom: '20px',
    lineHeight: 1.2,
  },
  divider: {
    width: '60px',
    height: '2px',
    background: '#c9a84c',
    marginBottom: '24px',
  },
  text: {
    color: '#7a7268',
    lineHeight: 1.9,
    fontSize: '15px',
    marginBottom: '30px',
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    marginBottom: '14px',
    color: '#b0a898',
    fontSize: '14px',
  },
  icon: { color: '#c9a84c', fontSize: '18px', width: '24px', textAlign: 'center' },
  form: {
    background: 'linear-gradient(180deg, rgba(22,22,22,0.96), rgba(18,18,18,0.96))',
    padding: 'clamp(20px, 5vw, 40px)',
    border: '1px solid rgba(201,168,76,0.12)',
    width: '100%',
    borderRadius: '26px',
    boxShadow: '0 28px 60px rgba(0,0,0,0.22)',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: 'clamp(12px, 2vw, 18px)',
  },
  submitBtn: {
    width: '100%',
    padding: '16px',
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
    transition: 'background 0.3s',
    marginTop: '4px',
  },
  success: {
    textAlign: 'center',
    padding: '30px',
    color: '#c9a84c',
    fontSize: '18px',
    fontFamily: "'Playfair Display', serif",
  },
};

export default function Reservations() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', time: '', guests: '2', notes: '' });
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const fieldStyle = (name) => ({
    ...inputStyle,
    borderColor: focusedField === name ? '#c9a84c' : '#2a2a2a',
    borderRadius: '16px',
  });

  return (
    <section id="reservations" style={styles.section}>
      <div style={styles.left}>
        <p style={styles.label}>Book a Table</p>
        <h2 style={styles.heading}>Reservo tavolinen tuaj</h2>
        <div style={styles.divider} />
        <p style={styles.text}>
          Join us for an unforgettable evening. We recommend booking in advance to secure your preferred time.
        </p>
        {[['🕐', 'Mon – Fri: 12:00 PM – 10:00 PM'], ['🕐', 'Sat – Sun: 11:00 AM – 11:00 PM'], ['📍', 'Bellobrad,Opojw'], ['📞', '045xxxxxx']].map(([icon, text], i) => (
          <div key={i} style={styles.infoItem}>
            <span style={styles.icon}>{icon}</span>
            <span>{text}</span>
          </div>
        ))}
      </div>
      <div style={styles.right}>
        <div style={styles.form}>
          {submitted ? (
            <div style={styles.success}>
              ✦ Thank you, {form.name}!<br />
              <span style={{ color: '#7a7268', fontSize: '14px', fontFamily: 'Lato' }}>
                Your reservation is confirmed. We look forward to welcoming you.
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={styles.row}>
                <input name="name" placeholder="Full Name" required value={form.name} onChange={handleChange} style={fieldStyle('name')} onFocus={() => setFocusedField('name')} onBlur={() => setFocusedField(null)} />
                <input name="email" type="email" placeholder="Email Address" required value={form.email} onChange={handleChange} style={fieldStyle('email')} onFocus={() => setFocusedField('email')} onBlur={() => setFocusedField(null)} />
              </div>
              <div style={styles.row}>
                <input name="date" type="date" required value={form.date} onChange={handleChange} style={fieldStyle('date')} onFocus={() => setFocusedField('date')} onBlur={() => setFocusedField(null)} />
                <input name="time" type="time" required value={form.time} onChange={handleChange} style={fieldStyle('time')} onFocus={() => setFocusedField('time')} onBlur={() => setFocusedField(null)} />
              </div>
              <div style={styles.row}>
                <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} style={fieldStyle('phone')} onFocus={() => setFocusedField('phone')} onBlur={() => setFocusedField(null)} />
                <select name="guests" value={form.guests} onChange={handleChange} style={{ ...fieldStyle('guests'), appearance: 'none' }} onFocus={() => setFocusedField('guests')} onBlur={() => setFocusedField(null)}>
                  {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n} style={{ background: '#1a1a1a' }}>{n} Guest{n > 1 ? 's' : ''}</option>)}
                </select>
              </div>
              <textarea name="notes" placeholder="Special requests or dietary needs..." value={form.notes} onChange={handleChange} rows={3} style={{ ...fieldStyle('notes'), resize: 'vertical' }} onFocus={() => setFocusedField('notes')} onBlur={() => setFocusedField(null)} />
              <button type="submit" style={styles.submitBtn}>Confirm Reservation</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}