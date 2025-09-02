import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTiktok, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faShieldHalved, faSitemap, faFileLines, faUserShield, faCircleCheck, faCloudArrowUp, faClipboardCheck, faChartLine, faBars, faTimes, faPlay, faArrowRight, faStar } from '@fortawesome/free-solid-svg-icons';

// --- Komponen Header (Tidak ada perubahan) ---
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const menuItems = [
    { to: "/home", label: "Beranda" },
    { to: "/about", label: "Tentang Kami" },
    { to: "/contact", label: "Kontak" },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans ${isScrolled ? 'bg-white/95 backdrop-blur-lg shadow-xl border-b border-gray-100' : 'bg-white/90 backdrop-blur-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center gap-3 group" aria-label="Beranda SiTuguMuda">
            <div className="relative">
              <img
                className="w-60 filter drop-shadow-2xl" 
                src="/logos/bps_logo/logo bps kota semarang hitam.png"
                alt="BPS Logo"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            
          </Link>
          
          <nav className="hidden md:flex items-center space-x-2">
            {menuItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="relative px-4 py-2 text-gray-700 hover:text-blue-600 rounded-xl font-semibold transition-all duration-300 group overflow-hidden"
              >
                <span className="relative z-10">{item.label}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-blue-100 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link to="/login" className="relative bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold hover:shadow-2xl hover:shadow-blue-300/50 hover:scale-105 transition-all duration-300 overflow-hidden group">
              <span className="relative z-10">Login</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-sky-600 to-blue-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </div>

          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 text-gray-700 hover:text-blue-600 rounded-xl hover:bg-blue-50 transition-all duration-300"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <FontAwesomeIcon icon={isMobileMenuOpen ? faTimes : faBars} className="w-5 h-5" />
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white/95 backdrop-blur-lg rounded-b-2xl">
            <nav className="py-4 space-y-2">
              {menuItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-left px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 rounded-xl font-semibold transition-all duration-300"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-2 px-4">
                <Link to="/login" className="block w-full text-center bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold hover:shadow-xl transition-all duration-300">
                  Login
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

// --- Komponen Carousel (Tidak ada perubahan) ---
const CarouselHomePage = () => {
  const images = [
    { src: "/img/bps/depan_bpskotasemarang.jpeg", alt: "Depan BPS Kota Semarang", title: "Kantor BPS Kota Semarang" },
    { src: "/img/bps/aulabps.jpeg", alt: "Aula BPS Kota Semarang", title: "Aula BPS" },
    { src: "/img/bps/bps_tampak_bawah_depan.jpg", alt: "BPS Tampak Bawah Depan", title: "Tampak Depan BPS" },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-blue-200/40 group aspect-video">
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${index === current ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
        >
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-blue-800/20"></div>
          <div className="absolute bottom-6 left-6 right-6">
            <h3 className="text-white font-sans font-bold text-xl drop-shadow-xl">{image.title}</h3>
          </div>
        </div>
      ))}
      
      <div className="absolute bottom-6 right-6 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === current
                ? 'bg-white shadow-lg scale-110'
                : 'bg-white/50 hover:bg-white/75 hover:scale-105'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-transparent group-hover:from-blue-500/10 group-hover:to-blue-800/10 transition-all duration-500"></div>
    </div>
  );
};

// --- Komponen Hero Section (Tidak ada perubahan) ---
const HeroSection = () => {
  return (
    <section id="home" className="pt-24 lg:pt-28 bg-gradient-to-br from-white via-blue-50/30 to-blue-100/30 relative overflow-hidden min-h-screen flex items-center">
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-40 right-16 w-24 h-24 bg-gradient-to-br from-blue-400/20 to-sky-400/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-gradient-to-br from-sky-400/20 to-blue-400/20 rounded-full blur-xl animate-pulse delay-2000"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="transform hover:scale-105 transition-transform duration-500">
             
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <FontAwesomeIcon key={i} icon={faStar} className="text-yellow-400 text-sm" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-gray-600 bg-gray-100 px-3 py-1 rounded-full">Platform Terpercaya</span>
              </div>
              
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
                <span className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 bg-clip-text text-transparent">
                  SiTuguMuda
                </span>
              </h1>
              
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-gray-700 tracking-tight">
                Kanal Evaluasi Performa 
                <span className="bg-gradient-to-r from-blue-600 to-sky-600 bg-clip-text text-transparent"> Mitra Statistik</span>
              </h2>
            </div>
            
            <div className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl border border-blue-200/50 shadow-2xl shadow-blue-100/50">
              <p className="font-sans text-lg text-gray-700 leading-relaxed">
                Platform digital modern untuk evaluasi performa Mitra Statistik dengan sistem penyimpanan yang 
                <span className="font-bold text-blue-600"> aman</span> dan 
                <span className="font-bold text-blue-700"> terintegrasi</span>.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/nilai" className="group relative bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-blue-300/40 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 overflow-hidden">
                <span className="relative z-10 flex items-center gap-3">
                    <FontAwesomeIcon icon={faPlay} className="group-hover:scale-110 transition-transform" />
                    <span>Mulai Penilaian</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-sky-600 to-blue-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              
            </div>
          </div>
          
          <div className="lg:order-last">
            <CarouselHomePage />
          </div>
        </div>
      </div>
    </section>
  );
};

const FeaturesSection = () => {
  const features = [
    { 
      icon: faShieldHalved, 
      title: "Keamanan Data Tinggi", 
      description: "Perlindungan data dengan enkripsi dan akses terbatas sesuai peran.",
      color: "from-blue-500 to-indigo-600",
      bgColor: "from-blue-50 to-indigo-50",
      hoverShadow: "hover:shadow-blue-200/50"
    },
    { 
      icon: faSitemap, 
      title: "Penilaian Hirarki", 
      description: "Sistem evaluasi berdasarkan struktur tim dari berbagai tingkat jabatan.",
      color: "from-teal-500 to-cyan-600",
      bgColor: "from-teal-50 to-cyan-50",
      hoverShadow: "hover:shadow-teal-200/50"
    },
    { 
      icon: faFileLines, 
      title: "Riwayat & Laporan", 
      description: "Akses riwayat penilaian dan laporan analitis untuk pengambilan keputusan.",
      color: "from-amber-500 to-orange-600",
      bgColor: "from-amber-50 to-orange-50",
      hoverShadow: "hover:shadow-amber-200/50"
    },
    { 
      icon: faUserShield, 
      title: "Login Terverifikasi", 
      description: "Login terintegrasi dengan email resmi BPS untuk memastikan keamanan akses.",
      color: "from-slate-500 to-slate-600",
      bgColor: "from-slate-50 to-gray-100",
      hoverShadow: "hover:shadow-slate-200/50"
    },
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-br from-white to-gray-50 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">

          <h3 className="font-serif text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-800 to-gray-800 bg-clip-text text-transparent mb-6">
            Fitur Unggulan
          </h3>
          <div className="w-32 h-1.5 bg-gradient-to-r from-blue-500 to-sky-500 mx-auto rounded-full shadow-lg"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group relative">
              {/* WARNA: Class dinamis untuk background dan shadow hover */}
              <div className={`relative h-full p-8 bg-gradient-to-br ${feature.bgColor} hover:bg-white rounded-3xl transition-all duration-500 border border-gray-200/50 hover:border-gray-300 shadow-lg hover:shadow-2xl ${feature.hoverShadow} hover:-translate-y-3 transform`}>
                <div className="relative z-10 mb-8">
                  {/* WARNA: Class dinamis untuk gradasi ikon */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} shadow-xl group-hover:shadow-2xl group-hover:scale-110 transition-all duration-500`}>
                    <FontAwesomeIcon icon={feature.icon} className="text-2xl text-white drop-shadow-sm" />
                  </div>
                </div>
                <div className="relative z-10">
                  <h4 className="font-serif text-xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-all">
                    {feature.title}
                  </h4>
                  <p className="font-sans text-base text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Komponen Cara Kerja (DENGAN PERBAIKAN WARNA) ---
const HowItWorksSection = () => {
    // WARNA: Palet warna sekunder agar lebih bervariasi
    const steps = [
        { icon: faCircleCheck, title: "Login", description: "Masuk dengan akun email BPS Anda yang terverifikasi.", color: "from-blue-500 to-indigo-600" },
        { icon: faCloudArrowUp, title: "Pilih Survei", description: "Pilih program survei atau sensus yang akan dievaluasi.", color: "from-teal-500 to-cyan-600" },
        { icon: faClipboardCheck, title: "Nilai", description: "Berikan penilaian objektif berdasarkan kriteria yang ditetapkan.", color: "from-amber-500 to-orange-600" },
        { icon: faChartLine, title: "Lihat Laporan", description: "Akses laporan komprehensif dan analisis untuk evaluasi.", color: "from-slate-500 to-slate-600" },
    ];

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden bg-gradient-to-br from-gray-50 via-blue-50/30 to-sky-50/30">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h3 className="font-serif text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-800 to-gray-800 bg-clip-text text-transparent mb-6">
            Cara Kerja Sistem
          </h3>
          <div className="w-32 h-1.5 bg-gradient-to-r from-blue-500 to-sky-500 mx-auto rounded-full shadow-lg"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center group">
              <div className="relative mb-8">
                {/* WARNA: Class dinamis untuk gradasi ikon */}
                <div className={`relative w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${step.color} text-white flex items-center justify-center shadow-xl group-hover:shadow-2xl group-hover:shadow-current/20 group-hover:scale-110 transition-all duration-500`}>
                  <FontAwesomeIcon icon={step.icon} className="text-3xl" />
                </div>
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-white font-bold text-sm shadow-lg border-4 border-white">
                  {index + 1}
                </div>
              </div>
              <h4 className="font-serif text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-800 transition-all">
                {step.title}
              </h4>
              <p className="font-sans text-base text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
                {step.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <Link to="/nilai" className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-sky-600 text-white px-8 py-4 rounded-2xl font-bold hover:shadow-2xl hover:shadow-blue-300/30 hover:scale-105 transition-all duration-300">
            <FontAwesomeIcon icon={faPlay} />
            <span>Mulai Sekarang</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

// --- Komponen Footer (Tidak ada perubahan) ---
const Footer = () => {
  return (
    <footer id="contact" className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden font-sans">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-sky-500"></div>
      <div className="absolute top-10 right-20 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-sky-500/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-10 left-16 w-24 h-24 bg-gradient-to-br from-sky-500/10 to-blue-500/10 rounded-full blur-xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <img
                  className="w-14 h-14 rounded-xl shadow-lg"
                  src="/logos/bps_logo/logo BPS only.png"
                  alt="BPS Logo"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-sky-400/20 rounded-xl"></div>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent">
                  SiTuguMuda
                </h3>
                <p className="text-sm font-semibold text-gray-400">BPS Kota Semarang</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Platform digital modern untuk evaluasi performa Mitra Statistik dengan sistem yang aman dan terintegrasi.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-xl font-semibold mb-6 text-blue-300">Tautan Cepat</h4>
            <ul className="space-y-4">
              <li>
                <Link to="/home" className="text-gray-300 hover:text-white hover:bg-gray-800/50 px-3 py-2 rounded-lg transition-all duration-300 flex items-center gap-2">
                  <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white hover:bg-gray-800/50 px-3 py-2 rounded-lg transition-all duration-300 flex items-center gap-2">
                  <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white hover:bg-gray-800/50 px-3 py-2 rounded-lg transition-all duration-300 flex items-center gap-2">
                  <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl font-semibold mb-6 text-blue-300">Kontak</h4>
            <div className="space-y-4 text-gray-300">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-blue-600 rounded-lg flex items-center justify-center mt-1 shrink-0">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <p>Jl. Perintis Kemerdekaan No.1, Semarang</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-blue-600 rounded-lg flex items-center justify-center mt-1 shrink-0">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <p>Email: bps3374@bps.go.id</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700/50 pt-12 mt-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} BPS Kota Semarang. Hak cipta dilindungi.
            </p>
            <div className="flex items-center space-x-6">
              <span className="text-gray-400 text-sm">Ikuti kami:</span>
              <div className="flex space-x-3">
                <a href="https://facebook.com" aria-label="Facebook" className="text-gray-400 hover:text-blue-400 transition-all duration-300 hover:scale-110">
                  <FontAwesomeIcon icon={faFacebook} size="lg" />
                </a>
                <a href="https://instagram.com/bpskotasemarang" aria-label="Instagram" className="text-gray-400 hover:text-blue-400 transition-all duration-300 hover:scale-110">
                  <FontAwesomeIcon icon={faInstagram} size="lg" />
                </a>
                <a href="https://www.tiktok.com/@bps.kota.semarang" aria-label="TikTok" className="text-gray-400 hover:text-blue-400 transition-all duration-300 hover:scale-110">
                  <FontAwesomeIcon icon={faTiktok} size="lg" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Komponen Utama ---
const HomePage = () => {
  return (
    <div className="bg-white font-sans overflow-x-hidden">
      <Helmet>
        <title>SiTuguMuda - BPS Kota Semarang</title>
        <meta name="description" content="Platform digital modern untuk evaluasi performa Mitra Statistik dengan sistem penyimpanan yang aman dan terintegrasi." />
      </Helmet>
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;