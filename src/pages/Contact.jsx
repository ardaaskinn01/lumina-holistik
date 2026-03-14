import React from 'react';
import { Phone } from 'lucide-react';
import { WHATSAPP_URL } from '../constants';
import WpLogo from '../assets/images/wp.png';

const Contact = () => {
  return (
    <section className="contact" style={{ padding: '40px 20px', minHeight: '80vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--dark)' }}>
      <div className="container animate-fade-in" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h2 className="section-title" style={{ color: 'var(--white)' }}>İletişime Geçin</h2>
        <div className="contact-wrapper">
          <p>Seanslarımız ve çalışmalarımız hakkında daha detaylı bilgi almak veya randevu oluşturmak için WhatsApp üzerinden saniyeler içinde doğrudan iletişime geçebilirsiniz.</p>
          
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ display: 'inline-flex', padding: '20px 40px', fontSize: '1.2rem', justifyContent: 'center', backgroundColor: '#25D366' }}>
            <img src={WpLogo} alt="WhatsApp" style={{ width: '28px', height: '28px', marginRight: '10px' }} />
            WhatsApp'tan Ulaşın
          </a>
          <div style={{ marginTop: '30px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '30px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
              <Phone size={20} color="var(--primary-light)" />
              <span style={{ fontSize: '1.2rem', textDecoration: 'none', color: 'white' }}>+90 536 826 66 86</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
