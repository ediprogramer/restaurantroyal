import React, { useState, useEffect } from 'react';

const navLinks = ['About', 'Menu', 'Ramazani', 'Reservations', 'Contact'];

const styles = {
  nav: (scrolled) => ({
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 'clamp(12px, 3vw, 18px) clamp(16px, 5vw, 60px)',
    background: scrolled ? 'rgba(10,10,10,0.92)' : 'rgba(10,10,10,0.22)',
    backdropFilter: 'blur(18px)',
    borderBottom: '1px solid rgba(201,168,76,0.14)',
    boxShadow: scrolled ? '0 18px 50px rgba(0,0,0,0.28)' : 'none',
    transition: 'all 0.4s ease',
  }),
  left: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  logo: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 'clamp(18px, 4vw, 26px)',
    color: '#c9a84c',
    letterSpacing: '3px',
    textDecoration: 'none',
    fontWeight: 700,
  },
  ul: {
    listStyle: 'none',
    display: 'flex',
    gap: 'clamp(16px, 3vw, 36px)',
    alignItems: 'center',
  },
  mobileMenu: {
    position: 'absolute',
    top: 'calc(100% + 10px)',
    left: '16px',
    right: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '16px',
    border: '1px solid rgba(201,168,76,0.16)',
    borderRadius: '20px',
    background: 'rgba(12,12,12,0.96)',
    backdropFilter: 'blur(20px)',
    boxShadow: '0 22px 50px rgba(0,0,0,0.32)',
  },
  link: {
    color: '#f5f0e8',
    textDecoration: 'none',
    fontSize: 'clamp(11px, 2vw, 13px)',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    fontWeight: 600,
    transition: 'color 0.3s',
  },
  mobileLink: {
    display: 'block',
    width: '100%',
    padding: '12px 14px',
    borderRadius: '14px',
    background: 'rgba(255,255,255,0.02)',
  },
  menuButton: {
    width: '44px',
    height: '44px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid rgba(201,168,76,0.22)',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.04)',
    color: '#f5f0e8',
    fontSize: '18px',
    cursor: 'pointer',
  },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 860);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    const handleResize = () => {
      const mobile = window.innerWidth < 860;
      setIsMobile(mobile);
      if (!mobile) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <nav style={styles.nav(scrolled)}>
      <div style={styles.left}>
        <a href="#hero" style={styles.logo}>Restaurant Royal</a>
      </div>
      {isMobile ? (
        <>
          <button
            type="button"
            aria-label="Toggle navigation"
            style={styles.menuButton}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? '×' : '≡'}
          </button>
          {menuOpen ? (
            <div style={styles.mobileMenu}>
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  style={{
                    ...styles.link,
                    ...styles.mobileLink,
                    color: hoveredLink === link ? '#c9a84c' : '#f5f0e8',
                  }}
                  onClick={() => setMenuOpen(false)}
                  onMouseEnter={() => setHoveredLink(link)}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  {link}
                </a>
              ))}
            </div>
          ) : null}
        </>
      ) : (
        <ul style={styles.ul}>
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                style={{
                  ...styles.link,
                  color: hoveredLink === link ? '#c9a84c' : '#f5f0e8',
                }}
                onMouseEnter={() => setHoveredLink(link)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}