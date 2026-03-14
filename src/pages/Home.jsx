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
      <div
        className="bg-fixed-overlay"
        style={{ 
          backgroundImage: `url(${BgImg})`,
          backgroundColor: 'transparent'
        }}
      ></div>

      {/* Hero Section */}
      <section className="hero section-transparent" style={{ paddingTop: '80px', minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div className="container">
          <div className="hero-content animate-fade-in content-overlay" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h1 style={{
              fontStyle: 'italic',
              fontSize: '3.5rem',
              fontWeight: '700',
              marginBottom: '30px',
              lineHeight: '1.2',
              color: 'var(--dark)'
            }}>
              <span style={{ color: 'var(--primary)' }}>"Enerjinizi Arındırın,</span><br />
              İçsel Dengenizi Yeniden Keşfedin."
            </h1>
            <p style={{ fontSize: '1.4rem', color: 'var(--text-light)', marginBottom: '40px', maxWidth: '700px', margin: '0 auto 40px' }}>
              Sertifikalı uzman ile yaşam enerjinizi dengeleyin, bilinçaltı blokajlarından arının ve yaşam koçluğu ile potansiyelinizi keşfedin. Daha huzurlu bir yaşam için ilk adımı atın.
            </p>
            <div className="hero-buttons" style={{ justifyContent: 'center' }}>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ padding: '20px 50px', fontSize: '1.3rem' }}>
                <img src={WpLogo} alt="WhatsApp" style={{ width: '48px', height: '48px' }} />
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
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.3s ease',
                backdropFilter: 'blur(5px)'
              }}>
                <div style={{ height: '350px', overflow: 'hidden' }}>
                  <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '30px', flexGrow: 1, textAlign: 'center' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--primary)', fontFamily: 'Outfit, sans-serif' }}>{item.title}</h3>
                  <p style={{ fontSize: '1.05rem', lineHeight: '1.6', color: 'var(--text-light)' }}>{item.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mini Info Section */}
      <section className="about section-transparent" style={{ padding: '100px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="content-overlay" style={{ padding: '60px' }}>
            <div style={{ display: 'inline-flex', padding: '15px', borderRadius: '50%', background: 'rgba(44, 95, 45, 0.1)', marginBottom: '30px' }}>
              <Leaf color="var(--primary)" size={48} />
            </div>
            <h2 style={{ fontSize: '2.8rem', marginBottom: '30px', color: 'var(--dark)', fontFamily: 'Outfit, sans-serif' }}>Ruhsal ve Bedensel Dengenizi Keşfedin</h2>
            <p style={{ maxWidth: '850px', margin: '0 auto 40px', fontSize: '1.25rem', color: 'var(--text-light)', lineHeight: '1.8' }}>
              Lumina Holistik olarak yaşam enerjinizi dengeleyerek, bilinçaltı kayıtlarınızı arındırıyor ve profesyonel yaşam koçluğu ile potansiyelinizi ortaya çıkarmanıza yardımcı oluyoruz. Kapsamlı seanslarımızla ilgili bilgi almak veya hakkımızda daha fazlasını öğrenmek için sitemizi keşfedin.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '25px', flexWrap: 'wrap' }}>
              <Link to="/hakkimizda" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', padding: '18px 35px' }}>
                Hakkımızda <ArrowRight size={22} />
              </Link>
              <Link to="/iletisim" className="btn btn-primary" style={{ backgroundColor: 'var(--dark)', display: 'inline-flex', alignItems: 'center', gap: '12px', padding: '18px 35px' }}>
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
