import React from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/hero';
import Menu from './components/Menu';
import Ramazani from './components/Ramazani';
import Reservations from './components/Reservations';
import AboutUs from './components/About';
import Contact from './components/Contact';
import Footer from './components/footer';

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <AboutUs />
      <Menu />
      <Ramazani />
      <Reservations />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;