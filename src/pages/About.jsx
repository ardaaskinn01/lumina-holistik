import React from 'react';
import { Award, Leaf } from 'lucide-react';
import SertifikaImage from '../assets/images/sertifika.png';

const About = () => {
  return (
    <section className="about container" style={{ padding: '40px 20px', minHeight: '80vh' }}>
      <div className="about-grid">
        <div className="about-image animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <img src={SertifikaImage} alt="Biyoenerji Sertifikası" />
        </div>
        <div className="about-text animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <h2 className="section-title" style={{ textAlign: 'center' }}>Hakkımızda</h2>
          <h3>Arınmanın Kaynağı İçinizde</h3>
          <p>Yılların getirdiği tecrübe ile yaşam yolculuğunuzda size rehberlik ediyoruz.</p>
          <p>Var olan yaşam enerjinizi dengeleyerek ruhsal dengenize, negatif enerjilerden arınmanıza ve hayallerinize giden yolda netlik kazanmanıza destek oluyoruz.</p>
          <p>Biyoenerji, Bilinçaltı Temizliği ve Yaşam Koçluğu seansları; bedenin, zihnin ve ruhun uyum içinde çalışmasını sağlayan bütünsel bir yaklaşımdır.</p>
        </div>
      </div>
    </section>
  );
};

export default About;
