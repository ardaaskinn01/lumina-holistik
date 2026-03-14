import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import LogoImage from '../assets/images/lumina.png';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenu(false);
  }, [location]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''} navbar-mobile-fixed`} style={{ padding: scrolled ? '10px 0' : '20px 0' }}>
      <div className="nav-container">
        <Link to="/" className="logo">
          <img src={LogoImage} alt="Lumina Biyoenerji" className="logo-img" />
        </Link>

        <div className={`nav-links ${mobileMenu ? 'active' : ''}`} style={mobileMenu ? { display: 'flex', flexDirection: 'column', position: 'absolute', top: '100%', left: 0, width: '100%', background: 'white', padding: '20px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' } : {}}>
          <Link to="/" className="nav-link" onClick={() => setMobileMenu(false)}>Ana Sayfa</Link>
          <Link to="/hakkimizda" className="nav-link" onClick={() => setMobileMenu(false)}>Hakkımızda</Link>
          <Link to="/hizmetler" className="nav-link" onClick={() => setMobileMenu(false)}>Hizmetler</Link>
          <Link to="/iletisim" className="nav-link" onClick={() => setMobileMenu(false)}>İletişim</Link>
        </div>

        <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} style={{ display: window.innerWidth > 768 ? 'none' : 'block', background: 'none', border: 'none', cursor: 'pointer' }}>
          {mobileMenu ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
