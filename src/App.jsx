import React, { useState, useEffect } from 'react';
import { Leaf, Award, HeartPulse, Sparkles, MessageCircle, Phone, Menu, X, ArrowRight } from 'lucide-react';
import './index.css';
import LogoImage from './assets/images/lumina.png';
import WpLogo from './assets/images/wp.png';

// WhatsApp bilgilerini güncelle
const WHATSAPP_NUMBER = "905368266868";
const WHATSAPP_MESSAGE = "Merhaba, biyoenerji seansları hakkında bilgi almak istiyorum.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#" className="logo">
          <img src={LogoImage} alt="Lumina Biyoenerji" className="logo-img" />
        </a>

        <div className={`nav-links ${mobileMenu ? 'active' : ''}`} style={mobileMenu ? {display: 'flex', flexDirection: 'column', position: 'absolute', top: '70px', left: 0, width: '100%', background: 'white', padding: '20px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)'} : {}}>
          <a href="#hero" className="nav-link" onClick={() => setMobileMenu(false)}>Ana Sayfa</a>
          <a href="#hakkimizda" className="nav-link" onClick={() => setMobileMenu(false)}>Hakkında</a>
          <a href="#hizmetler" className="nav-link" onClick={() => setMobileMenu(false)}>Hizmetler</a>
          <a href="#galeri" className="nav-link" onClick={() => setMobileMenu(false)}>Galeri</a>
          <a href="#iletisim" className="nav-link" onClick={() => setMobileMenu(false)}>İletişim</a>
        </div>

        <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} style={{display: window.innerWidth > 768 ? 'none' : 'block', background: 'none', border: 'none', cursor: 'pointer'}}>
          {mobileMenu ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

const App = () => {
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="hero">
        <div className="container" style={{display: 'flex', alignItems: 'center'}}>
          <div className="hero-content animate-fade-in">
            <h1>Biyoenerji ve Bilinçaltı<br /><span>Arınma ile Yenilenin</span></h1>
            <p>Sertifikalı uzman ile yaşam enerjinizi dengeleyin, bilinçaltı blokajlarından ve negatif enerjilerden arının. Daha huzurlu bir yaşam için ilk adımı atın.</p>
            <div className="hero-buttons">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <img src={WpLogo} alt="WhatsApp" style={{ width: '24px', height: '24px' }} />
                Hemen Randevu Al
              </a>
              <a href="#hakkimizda" className="btn btn-primary" style={{backgroundColor: 'transparent', color: 'var(--primary)', border: '2px solid var(--primary)', boxShadow: 'none'}}>
                Daha Fazla Bilgi
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Hakkımızda Section */}
      <section id="hakkimizda" className="about container">
        <div className="about-grid">
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2000&auto=format&fit=crop" alt="Biyoenerji Uzmanı" />
            <div style={{position: 'absolute', bottom: '20px', left: '20px', background: 'white', padding: '15px 25px', borderRadius: '15px', display: 'flex', alignItems: 'center', gap: '15px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)'}}>
              <Award color="var(--primary)" size={40} />
              <div>
                <h4 style={{margin: 0, color: 'var(--dark)'}}>Uluslararası</h4>
                <p style={{margin: 0, color: 'var(--text-light)', fontSize: '0.9rem'}}>Sertifikalı Uzman</p>
              </div>
            </div>
          </div>
          <div className="about-text">
            <h2 className="section-title" style={{textAlign: 'left'}}>Hakkında</h2>
            <h3>Arınmanın Kaynağı İçinizde</h3>
            <p>Yılların getirdiği tecrübe ve uluslararası sertifikalı eğitimlerimle, var olan yaşam enerjinizi dengeleyerek ruhsal dengenize ve negatif enerjilerden arınmanıza rehberlik ediyorum.</p>
            <p>Biyoenerji ve Bilinçaltı Temizliği seansları, bedenin ve zihnin kendi kendini dengeleme mekanizmasını harekete geçiren, tamamen doğal uygulamalardır.</p>
            <ul style={{marginTop: '30px'}}>
              {['Enerji Meridyenleri Temizliği', 'Çakra ve Aura Dengeleme', 'Bilinçaltı Blokaj Arındırma', 'Negatif Enerji Temizliği', 'Aile Dizimi Rehberliği'].map((item, i) => (
                <li key={i} style={{display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', fontSize: '1.1rem', color: 'var(--dark)'}}>
                  <div style={{width: '24px', height: '24px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <Leaf color="white" size={12} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Hizmetler Section */}
      <section id="hizmetler" className="services">
        <div className="container">
          <h2 className="section-title">Hizmetlerimiz</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon"><HeartPulse size={40} /></div>
              <h3>Çakra & Negatif Enerji</h3>
              <p>Vücudunuzdaki enerji merkezlerindeki ve aura alanınızdaki negatif birikimleri temizleyerek enerjinin serbestçe akmasını sağlıyoruz.</p>
            </div>
            <div className="service-card">
              <div className="service-icon"><Sparkles size={40} /></div>
              <h3>Bilinçaltı Temizleme</h3>
              <p>Bilinçaltınızdaki kısıtlayıcı inançları, geçmişten gelen blokajları ve duygusal yükleri arındırarak özgürleşmenize destek oluyoruz.</p>
            </div>
            <div className="service-card">
              <div className="service-icon"><Leaf size={40} /></div>
              <h3>Aile Dizimi Seansı</h3>
              <p>Köklerinizden gelen sistemik yükleri fark ederek, aile bağlarındaki tıkanıklıkları aile dizimi yöntemiyle çözüme kavuşturuyoruz.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Galeri Section */}
      <section id="galeri" className="gallery container">
        <h2 className="section-title">Galeri</h2>
        <div className="gallery-grid">
          {[
            'https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=500&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1600618528240-fb9fc964b853?w=500&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1518314916381-77a37c2a49ae?w=500&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1515023115689-589c33041d3c?w=500&auto=format&fit=crop',
          ].map((src, i) => (
            <div className="gallery-item" key={i}>
              <img src={src} alt={`Seans Ortamı ${i + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      {/* İletişim Section */}
      <section id="iletisim" className="contact">
        <div className="container">
          <h2 className="section-title">İletişime Geçin</h2>
          <div className="contact-wrapper">
            <p>Seanslar hakkında detaylı bilgi almak veya randevu oluşturmak için WhatsApp üzerinden saniyeler içinde doğrudan iletişime geçebilirsiniz.</p>
            
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{display: 'inline-flex', padding: '20px 40px', fontSize: '1.2rem', justifyContent: 'center'}}>
              <img src={WpLogo} alt="WhatsApp" style={{ width: '28px', height: '28px' }} />
              WhatsApp'tan Ulaşın
            </a>
            <div style={{marginTop: '30px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '30px', display: 'flex', flexDirection: 'column', gap: '15px'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'}}>
                <Phone size={20} color="var(--primary-light)" />
                <span>+90 536 826 66 86</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <img src={LogoImage} alt="Lumina Logo" className="logo-img footer-logo" style={{filter: 'brightness(0) invert(1)', opacity: 0.8}} />
          <p>© {new Date().getFullYear()} BiyoEnerji Uzmanı. Tüm hakları saklıdır.</p>
          <p style={{fontSize: '0.8rem', marginTop: '10px', color: 'rgba(255,255,255,0.4)'}}>Bu site bir tanıtım ve iletişim platformudur. Biyoenerji uygulamaları tıbbi tedavi yerine geçmez.</p>
        </div>
      </footer>

      {/* Floating Action Button */}
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="floating-whatsapp" title="WhatsApp'tan Ulaşın">
        <img src={WpLogo} alt="WhatsApp" style={{ width: '32px', height: '32px' }} />
      </a>
    </div>
  );
};

export default App;
