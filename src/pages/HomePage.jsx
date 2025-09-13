import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTiktok, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faShieldHalved, faSitemap, faFileLines, faUserShield, faCircleCheck, faCloudArrowUp, faClipboardCheck, faChartLine, faBars, faTimes, faAward } from '@fortawesome/free-solid-svg-icons';

// --- Header Component - Improved ---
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
    
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans ${
      isScrolled 
        ? 'bg-white/98 backdrop-blur-xl shadow-lg border-b border-gray-100' 
        : 'bg-white/95 backdrop-blur-md'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
          {/* Logo Section - More Professional */}
          <Link to="/" className="flex items-center gap-4 group" aria-label="Beranda SiTuguMuda">
            <div className="relative flex items-center">
              <img
                className="w-12 h-12 object-contain transition-transform duration-300 group-hover:scale-105" 
                src="/logos/bps_logo/logo BPS only.png"
                alt="BPS Logo"
              />
              <div className="ml-3 border-l-2 border-blue-600 pl-3">
                <div className="text-lg font-bold text-gray-800 leading-tight">SiTuguMuda</div>
                <div className="text-xs text-gray-600 font-medium">BPS Kota Semarang</div>
              </div>
            </div>
          </Link>
          
          {/* Desktop Navigation - More Refined */}
          <nav className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="relative px-5 py-2.5 text-gray-700 hover:text-blue-700 rounded-lg font-medium text-sm transition-all duration-300 group"
              >
                <span className="relative z-10">{item.label}</span>
                <div className="absolute inset-0 bg-blue-50 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-lg"></div>
              </Link>
            ))}
          </nav>

          {/* Login Button - More Professional */}
          <div className="hidden lg:block">
            <Link to="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium text-sm transition-all duration-300 shadow-sm hover:shadow-md">
              Masuk Sistem
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 text-gray-700 hover:text-blue-600 rounded-lg hover:bg-gray-50 transition-all duration-300"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <FontAwesomeIcon icon={isMobileMenuOpen ? faTimes : faBars} className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Menu - Improved */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white/98 backdrop-blur-xl">
            <nav className="py-4 space-y-1">
              {menuItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg font-medium text-sm transition-all duration-300"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3 px-4">
                <Link to="/login" className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium text-sm transition-all duration-300">
                  Masuk Sistem
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

// --- Carousel Component - Enhanced ---
const CarouselHomePage = () => {
  const images = [
    { src: "/img/bps/Gambar1.JPG", alt: "Keluarga BPS Kota Semarang", title: "Kantor BPS Kota Semarang" },
    { src: "/img/bps/Gambar2.jpg", alt: "Keluarga BPS Kota Semarang", title: "Kantor BPS Kota Semarang" },
    { src: "/img/bps/Gambar3.jpg", alt: "Keluarga BPS Kota Semarang", title: "Kantor BPS Kota Semarang" },
    { src: "/img/bps/4.jpeg", alt: "Keluarga BPS Kota Semarang", title: "Kantor BPS Kota Semarang" },

  ];


  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative overflow-hidden rounded-2xl shadow-xl bg-gray-100">
      <div className="aspect-[16/10] relative">
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-white font-semibold text-lg drop-shadow-lg">{image.title}</h3>
            </div>
          </div>
        ))}
        
        {/* Indicators */}
        <div className="absolute bottom-4 right-4 flex space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === current
                  ? 'bg-white'
                  : 'bg-white/60 hover:bg-white/80'
              }`}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Hero Section - More Professional ---
const HeroSection = () => {
  return (
    <section className="pt-20 pb-16 bg-gradient-to-br from-blue-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
              <FontAwesomeIcon icon={faAward} className="text-blue-600" />
              Platform Evaluasi Resmi
            </div>
            
            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                <span className="text-blue-600">SiTugu</span>Muda
              </h1>
              <h2 className="text-xl md:text-2xl text-gray-700 font-medium leading-relaxed">
                Sistem Informasi Evaluasi Performa Mitra Statistik
                <br />
                <span className="text-blue-600 font-semibold">BPS Kota Semarang</span>
              </h2>
            </div>
            
            {/* Description */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <p className="text-gray-700 text-lg leading-relaxed">
                Platform digital terintegrasi untuk mengevaluasi dan memantau kinerja 
                Mitra Statistik dalam mendukung kegiatan survei dan sensus BPS Kota Semarang.
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              
              
            </div>
          </div>
          
          {/* Image Carousel */}
          <div className="lg:order-last">
            <CarouselHomePage />
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Features Section - More Structured ---
const FeaturesSection = () => {
  const features = [
    { 
      icon: faShieldHalved, 
      title: "Keamanan Data Terjamin", 
      description: "Sistem keamanan berlapis dengan enkripsi data dan kontrol akses berbasis peran pengguna.",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    { 
      icon: faSitemap, 
      title: "Evaluasi Hierarkis", 
      description: "Struktur penilaian bertingkat sesuai dengan hierarki organisasi dan peran mitra statistik.",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    { 
      icon: faFileLines, 
      title: "Laporan Komprehensif", 
      description: "Akses laporan dan analisis kinerja yang mendalam untuk pengambilan keputusan strategis.",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    { 
      icon: faUserShield, 
      title: "Autentikasi Terintegrasi", 
      description: "Sistem login yang terintegrasi dengan database resmi BPS untuk memastikan keamanan akses.",
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Keunggulan Sistem
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Platform yang dirancang khusus untuk memenuhi kebutuhan evaluasi 
            dan monitoring kinerja mitra statistik secara profesional
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group">
              <div className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-lg transition-all duration-300 h-full">
                <div className={`inline-flex items-center justify-center w-14 h-14 ${feature.bgColor} rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <FontAwesomeIcon icon={feature.icon} className={`text-2xl ${feature.color}`} />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- How It Works Section - More Professional ---
const HowItWorksSection = () => {
  const steps = [
    { 
      icon: faCircleCheck, 
      title: "Autentikasi", 
      description: "Login menggunakan akun email resmi BPS yang telah terverifikasi sistem.",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    { 
      icon: faCloudArrowUp, 
      title: "Pilih Program", 
      description: "Pilih program survei atau sensus yang akan dievaluasi kinerjanya.",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    { 
      icon: faClipboardCheck, 
      title: "Lakukan Penilaian", 
      description: "Berikan evaluasi berdasarkan kriteria dan indikator yang telah ditetapkan.",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    { 
      icon: faChartLine, 
      title: "Analisis Hasil", 
      description: "Akses dashboard dan laporan analitik untuk monitoring dan evaluasi berkelanjutan.",
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Alur Kerja Sistem
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Proses evaluasi yang terstruktur dan sistematis untuk memastikan 
            objektivitas dan konsistensi dalam penilaian kinerja
          </p>
        </div>
        
        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center group">
              {/* Step Number */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-bold z-10">
                {index + 1}
              </div>
              
              {/* Content Card */}
              <div className="bg-gray-50 hover:bg-white border border-gray-200 hover:border-gray-300 rounded-2xl p-8 pt-12 shadow-sm hover:shadow-lg transition-all duration-300 h-full">
                <div className={`inline-flex items-center justify-center w-16 h-16 ${step.bgColor} rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <FontAwesomeIcon icon={step.icon} className={`text-2xl ${step.color}`} />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">
                  {step.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
              
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gray-300 z-0"></div>
              )}
            </div>
          ))}
        </div>
        
        {/* CTA */}
        <div className="text-center">
          
        </div>
      </div>
    </section>
  );
};

// --- Footer - More Professional ---
const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center space-x-4">
              <img
                className="w-12 h-12 rounded-lg"
                src="/logos/bps_logo/logo BPS only.png"
                alt="BPS Logo"
              />
              <div>
                <h3 className="text-2xl font-bold">SiTuguMuda</h3>
                <p className="text-gray-400 text-sm">BPS Kota Semarang</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed max-w-md">
              Sistem Informasi Evaluasi Performa Mitra Statistik yang mendukung 
              kegiatan statistik BPS Kota Semarang secara digital dan terintegrasi.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Informasi Kontak</h4>
            <div className="space-y-4 text-gray-300 text-sm">
              <div>
                <p className="font-medium">Alamat:</p>
                <p>Badan Pusat Statistik Kota SemarangJl. Inspeksi Kali Semarang No.1 Semarang-Jawa Tengah; Telp (024) 3546413 Faks (024) 3546413</p>
              </div>
              <div>
                <p className="font-medium">Email:</p>
                <p>bps3374@bps.go.id</p>
              </div>
              <div>
                <p className="font-medium">Website:</p>
                <p>semarangkota.bps.go.id</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} BPS Kota Semarang. Seluruh hak cipta dilindungi undang-undang.
            </p>
            <div className="flex items-center space-x-6">
              <span className="text-gray-400 text-sm">Media Sosial:</span>
              <div className="flex space-x-4">
                <a 
                  href="https://www.facebook.com/share/15kaTSynzD/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
                  aria-label="Facebook"
                >
                  <FontAwesomeIcon icon={faFacebook} size="lg" />
                </a>
                <a 
                  href="https://instagram.com/bpskotasemarang" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-300"
                  aria-label="Instagram"
                >
                  <FontAwesomeIcon icon={faInstagram} size="lg" />
                </a>
                <a 
                  href="https://www.tiktok.com/@bps.kota.semarang" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                  aria-label="TikTok"
                >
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

// --- Main Component ---
const HomePage = () => {
  return (
    <div className="bg-white font-sans">
      <Helmet>
        <title>SiTuguMuda - Sistem Evaluasi Mitra Statistik | BPS Kota Semarang</title>
        <meta 
          name="description" 
          content="Platform digital terintegrasi untuk evaluasi dan monitoring kinerja Mitra Statistik BPS Kota Semarang. Sistem yang aman, terstruktur, dan mudah digunakan." 
        />
        <meta name="keywords" content="BPS, Semarang, Mitra Statistik, Evaluasi, Sistem Informasi" />
        <meta name="author" content="BPS Kota Semarang" />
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