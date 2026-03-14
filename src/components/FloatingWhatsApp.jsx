import React from 'react';
import { WHATSAPP_URL } from '../constants';
import WpLogo from '../assets/images/wp.png';

const FloatingWhatsApp = () => {
  return (
    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="floating-whatsapp" title="WhatsApp'tan Ulaşın">
      <img src={WpLogo} alt="WhatsApp" style={{ width: '48px', height: '48px' }} />
    </a>
  );
};

export default FloatingWhatsApp;
