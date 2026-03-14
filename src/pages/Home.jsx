import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, ArrowRight } from 'lucide-react';
import { WHATSAPP_URL } from '../constants';
import WpLogo from '../assets/images/wp.png';
import DizimImg from '../assets/images/dizim.jpg';
import BilincaltiImg from '../assets/images/bilincalti.jpg';
import BiyoenerjiImg from '../assets/images/biyoenerji.jpg';
import CakraImg from '../assets/images/cakra.jpg';
import BgImg from '../assets/images/bg.png';

const Home = () => {
  React.useEffect(() => {
    document.body.classList.add('has-fixed-bg');
    return () => document.body.classList.remove('has-fixed-bg');
  }, []);

  return (
    <div className="home-page-wrapper">
      {/* Fixed Background Overlay */}
      <div className="bg-fixed-overlay" style={{ backgroundImage: `url(${BgImg})` }}></div>

      {/* Hero Section */}
      <section className="hero section-transparent" style={{ paddingTop: '100px', minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div className="container">
          <div className="hero-content animate-fade-in content-overlay" style={{ maxWidth: '950px', margin: '0 auto' }}>
            <h1 style={{
              fontStyle: 'italic',
              fontSize: '3.8rem',
              fontWeight: '700',
              marginBottom: '30px',
              lineHeight: '1.2',
              color: 'var(--dark)'
            }}>
              <span style={{ color: 'var(--primary)' }}>"Enerjinizi Arındırın,</span><br />
              İçsel Dengenizi Yeniden Keşfedin."
            </h1>
            <p style={{ fontSize: '1.45rem', color: '#444', marginBottom: '45px', maxWidth: '750px', margin: '0 auto 45px', fontWeight: '500' }}>
              Sertifikalı uzman ile yaşam enerjinizi dengeleyin, bilinçaltı blokajlarından arının ve yaşam koçluğu ile potansiyelinizi keşfedin. Daha huzurlu bir yaşam için ilk adımı atın.
            </p>
            <div className="hero-buttons" style={{ justifyContent: 'center' }}>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ padding: '22px 60px', fontSize: '1.4rem' }}>
                <img src={WpLogo} alt="WhatsApp" style={{ width: '60px', height: '60px' }} />
                Hemen Randevu Al
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Informational Cards Section */}
      <section className="section-transparent" style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '30px',
            alignItems: 'stretch'
          }}>
            {[
              {
                title: "Aile Dizimi Nedir?",
                content: "Aile dizimi, geçmiş nesillerden devraldığımız enerjetik bağları fark edip şifalandırarak yaşam yolumuzda özgürleşmemizi sağlar.",
                image: DizimImg
              },
              {
                title: "Bilinçaltı Nedir?",
                content: "Zihnimizdeki kısıtlayıcı inanç kalıplarını dönüştürüp, ruhsal blokajları arındırarak potansiyelinizi yeniden aktive ediyoruz.",
                image: BilincaltiImg
              },
              {
                title: "Biyoenerji Nedir?",
                content: "Enerji alanındaki dengesizlikleri gidererek, bedenin doğal ritmine ve ruhsal bütünlüğüne kavuşmasına profesyonel destek sağlıyoruz.",
                image: BiyoenerjiImg
              },
              {
                title: "Çakra Nedir?",
                content: "Tıkanmış enerji merkezlerini temizleyerek akışı düzenliyor, içsel huzurunuzu ve yaşam sevincinizi güvenle artırıyoruz.",
                image: CakraImg
              }
            ].map((item, index) => (
              <div key={index} className="animate-fade-in" style={{
                backgroundColor: 'rgba(255, 255, 255, 0.6)', /* Increased opacity for better readability */
                borderRadius: '25px',
                overflow: 'hidden',
                boxShadow: '0 15px 35px rgba(0,0,0,0.15)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.3s ease',
                backdropFilter: 'blur(15px)',
                border: '1px solid rgba(255,255,255,0.4)',
                padding: '10px' /* Small inner padding for card content */
              }}>
                <div style={{ height: '350px', overflow: 'hidden', borderRadius: '20px' }}>
                  <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '35px 20px', flexGrow: 1, textAlign: 'center' }}>
                  <h3 style={{ fontSize: '1.6rem', marginBottom: '15px', color: 'var(--primary)', fontFamily: 'Outfit, sans-serif' }}>{item.title}</h3>
                  <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#444', fontWeight: '500' }}>{item.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mini Info Section */}
      <section className="about section-transparent" style={{ padding: '120px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="content-overlay" style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ display: 'inline-flex', padding: '20px', borderRadius: '50%', background: 'rgba(44, 95, 45, 0.1)', marginBottom: '35px' }}>
              <Leaf color="var(--primary)" size={56} />
            </div>
            <h2 style={{ fontSize: '3rem', marginBottom: '30px', color: 'var(--dark)', fontFamily: 'Outfit, sans-serif' }}>Ruhsal ve Bedensel Dengenizi Keşfedin</h2>
            <p style={{ maxWidth: '850px', margin: '0 auto 45px', fontSize: '1.3rem', color: '#444', lineHeight: '1.8', fontWeight: '500' }}>
              Lumina Holistik olarak yaşam enerjinizi dengeleyerek, bilinçaltı kayıtlarınızı arındırıyor ve profesyonel yaşam koçluğu ile potansiyelinizi ortaya çıkarmanıza yardımcı oluyoruz. Kapsamlı seanslarımızla ilgili bilgi almak veya hakkımızda daha fazlasını öğrenmek için sitemizi keşfedin.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '25px', flexWrap: 'wrap' }}>
              <Link to="/hakkimizda" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', padding: '18px 45px', fontSize: '1.1rem' }}>
                Hakkımızda <ArrowRight size={22} />
              </Link>
              <Link to="/iletisim" className="btn btn-primary" style={{ backgroundColor: 'var(--dark)', color: 'white', display: 'inline-flex', alignItems: 'center', gap: '12px', padding: '18px 45px', fontSize: '1.1rem' }}>
                İletişime Geçin <ArrowRight size={22} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
