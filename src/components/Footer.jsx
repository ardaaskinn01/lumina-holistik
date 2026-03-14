import React from 'react';
import LogoImage from '../assets/images/lumina.png';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <img src={LogoImage} alt="Lumina Logo" className="logo-img footer-logo" style={{ filter: 'brightness(0) invert(1)', opacity: 0.8 }} />
        <p>© {new Date().getFullYear()} Lumina Holistik. Tüm hakları saklıdır.</p>
      </div>
    </footer>
  );
};

export default Footer;
