import React from 'react';
import { HeartPulse, Sparkles, Leaf, BatteryCharging, Focus, GitBranch, Activity, Compass } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Compass size={40} />,
      title: "Profesyonel Yaşam Koçluğu",
      desc: "Hedeflerinize ulaşmanız, potansiyelinizi keşfetmeniz ve yaşam kalitenizi artırmanız için profesyonel rehberlik ve koçluk desteği sağlıyoruz."
    },
    {
      icon: <Focus size={40} />,
      title: "Bilinçaltı Temizliği",
      desc: "Bilinçaltınızdaki kısıtlayıcı inançları, geçmişten gelen blokajları ve duygusal yükleri arındırarak özgürleşmenizi destekliyoruz."
    },
    {
      icon: <Sparkles size={40} />,
      title: "Nazar ve Ağırlık Temizliği",
      desc: "Üzerinizdeki nazar göz yüklerini, enerjinizi aşağı çeken ağırlıkları şifa ile temizleyerek aura alanınızı rahatlatıyoruz."
    },
    {
      icon: <BatteryCharging size={40} />,
      title: "Çakra ve Negatif Enerji Arındırma",
      desc: "Vücuttaki tüm zararlı negatif enerjilerin ve 7 temel çakranızdaki bütün blokajların sıfırlanarak temizlenmesi."
    },
    {
      icon: <Activity size={40} />,
      title: "Ağrılara Yönelik Enerji Desteği",
      desc: "Vücudunuzda ağrı hissettiğiniz bölgelerdeki enerji tıkanıklıklarını açarak, bölgenin enerjetik sağlığına ve dengesine kavuşmasına destek olma."
    },
    {
      icon: <GitBranch size={40} />,
      title: "Atalardan Gelen Aktarımları Şifalandırma",
      desc: "Atalarınızdan ve genetik kodlamalarınızdan bugüne yansıyan karmik tıkanıklıkların ve karmik yüklerin kökünden arındırılması."
    },
    {
      icon: <HeartPulse size={40} />,
      title: "Ruhsal Dengeleme ve Arınma",
      desc: "Panik Atak, Anksiyete, yoğun stres ve korku durumlarındaki enerji alanlarını dengeleyerek ruhani ve zihinsel sükunete kavuşma desteği."
    }
  ];

  return (
    <section className="services" style={{ minHeight: '80vh', padding: '40px 20px', backgroundColor: 'var(--light)' }}>
      <div className="container animate-fade-in">
        <h2 className="section-title">Çalıştığımız Alanlar</h2>
        <div className="services-grid" style={{ marginTop: '30px' }}>
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon" style={{ marginBottom: '15px' }}>
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p style={{ marginTop: '10px' }}>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
