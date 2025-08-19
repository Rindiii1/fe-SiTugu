import { Helmet } from "react-helmet-async";
import { Link } from "react-router";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faShieldHalved, faSitemap, faFileLines, faUserShield } from '@fortawesome/free-solid-svg-icons';
import { faCircleCheck, faCloudArrowUp, faClipboardCheck, faChartLine, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import HomePageBtn from "../components/buttons/HomePageBtn";

// --- Header Component ---
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const menuItems = [
    { to: "/home", label: "Beranda" },
    { to: "/about", label: "Tentang Kami" },
    { to: "/contact", label: "Kontak" },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-lg shadow-xl' : 'bg-white/85 backdrop-blur-md shadow-lg'
    } border-b border-white/20`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center gap-4">
            <Link to={"/#"} className="flex items-center gap-3 group" aria-label="Beranda SiTuguMuda">
              <div className="relative">
                <img
                  className="w-10 h-10 sm:w-12 sm:h-12 transition-transform duration-300 group-hover:scale-110 rounded-lg shadow-md"
                  src="/logos/bps_logo/logo BPS only.png"
                  alt="BPS Logo"
                  onError={(e) => {
                    e.target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iIzI1M2Q5MCIvPgo8dGV4dCB4PSIyMCIgeT0iMjYiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTYiIGZvbnQtd2VpZ2h0PSJib2xkIj5CUFM8L3RleHQ+Cjwvc3ZnPgo=";
                  }}
                />
              </div>
              
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
            {menuItems.map((item, index) => (
              <Link 
                key={index}
                to={item.to} 
                className="text-[#253d90] font-medium hover:text-blue-600 transition-all duration-300 relative group px-3 py-2 rounded-lg hover:bg-blue-50"
              >
                {item.label}
                <span className="absolute bottom-0 left-3 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMobileMenu}
            className="md:hidden p-2 text-[#253d90] hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300"
            aria-label={isMobileMenuOpen ? "Tutup menu utama" : "Buka menu utama"}
          >
            <FontAwesomeIcon icon={isMobileMenuOpen ? faTimes : faBars} className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-lg shadow-xl border-t border-white/20">
            <nav className="flex flex-col p-4 gap-2" aria-label="Mobile Navigation">
              {menuItems.map((item, index) => (
                <Link 
                  key={index}
                  to={item.to} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-[#253d90] font-medium hover:text-blue-600 hover:bg-blue-50 px-4 py-3 rounded-lg transition-all duration-300"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

// --- Footer Component ---
const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-r from-slate-50 to-blue-50 border-t border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <img
               className="w-12 h-12 rounded-lg shadow-md"
              src="/logos/bps_logo/logo BPS only.png"
              alt="BPS Logo"
              onError={(e) => {
                e.target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iIzI1M2Q5MCIvPgo8dGV4dCB4PSIyMCIgeT0iMjYiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTYiIGZvbnQtd2VpZ2h0PSJib2xkIj5CUFM8L3RleHQ+Cjwvc3ZnPgo=";
              }}
            />
            <div>
              <p className="text-sm font-semibold text-gray-800">
                SiTuguMuda - BPS Kota Semarang
              </p>
              <p className="text-xs text-gray-600">
                © {new Date().getFullYear()} Hak cipta dilindungi.
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <span className="text-sm text-gray-600 hidden sm:block font-medium">Ikuti kami:</span>
            <div className="flex gap-4">
              <a 
                href="https://facebook.com" 
                aria-label="Facebook"
                className="text-gray-600 hover:text-[#253d90] transition-all duration-300 transform hover:scale-110 p-2 rounded-full hover:bg-blue-50"
              >
                <FontAwesomeIcon icon={faFacebook} className="text-lg" />
              </a>
              <a 
                href="https://twitter.com" 
                aria-label="Twitter"
                className="text-gray-600 hover:text-[#253d90] transition-all duration-300 transform hover:scale-110 p-2 rounded-full hover:bg-blue-50"
              >
                <FontAwesomeIcon icon={faTwitter} className="text-lg" />
              </a>
              <a 
                href="https://instagram.com" 
                aria-label="Instagram"
                className="text-gray-600 hover:text-[#253d90] transition-all duration-300 transform hover:scale-110 p-2 rounded-full hover:bg-blue-50"
              >
                <FontAwesomeIcon icon={faInstagram} className="text-lg" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Carousel Component ---
const CarouselHomePage = () => {
  const images = [
    { src: "/img/bps/depan_bpskotasemarang.jpeg", alt: "Depan BPS Kota Semarang", title: "Kantor BPS Kota Semarang", fallback: "https://via.placeholder.com/800x400/253d90/ffffff?text=Kantor+BPS+Kota+Semarang" },
    { src: "/img/bps/aulabps.jpeg", alt: "Aula BPS Kota Semarang", title: "Aula BPS", fallback: "https://via.placeholder.com/800x400/253d90/ffffff?text=Aula+BPS" },
    { src: "/img/bps/bps_tampak_bawah_depan.jpg", alt: "BPS Tampak Bawah Depan", title: "Tampak Depan BPS", fallback: "https://via.placeholder.com/800x400/253d90/ffffff?text=Tampak+Depan+BPS" },
  ];

  const [current, setCurrent] = useState(0);
  const [imageErrors, setImageErrors] = useState(Array(images.length).fill(false));
  const [imageLoading, setImageLoading] = useState(Array(images.length).fill(true));

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  const handleError = (index) => {
    setImageErrors((prev) => {
      const updated = [...prev];
      updated[index] = true;
      return updated;
    });
    setImageLoading((prev) => {
      const updated = [...prev];
      updated[index] = false;
      return updated;
    });
  };

  const handleLoad = (index) => {
    setImageLoading((prev) => {
      const updated = [...prev];
      updated[index] = false;
      return updated;
    });
  };

  const goToSlide = (index) => setCurrent(index);
  const goToPrevious = () => setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const goToNext = () => setCurrent((prev) => (prev + 1) % images.length);

  return (
    <section className="flex-1 relative overflow-hidden rounded-2xl shadow-2xl group bg-gray-100 min-h-[300px] md:min-h-[400px]">
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-20 pointer-events-none"></div>

      <div className="relative w-full h-full carousel-container">
        {images.map((image, index) => (
          <div 
            key={index} 
            className={`absolute inset-0 transition-all duration-1000 ease-in-out carousel-slide ${
              index === current ? "opacity-100 z-10 scale-100 active" : "opacity-0 z-0 scale-105 inactive"
            }`}
          >
            {imageLoading[index] && (
              <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
                <div className="text-gray-500">Memuat gambar...</div>
              </div>
            )}
            
            <img
              src={imageErrors[index] ? image.fallback : image.src}
              alt={image.alt}
              className="w-full h-full object-cover carousel-image"
              style={{ minHeight: "300px" }}
              onError={() => handleError(index)}
              onLoad={() => handleLoad(index)}
            />
            
            {index === current && (
              <div className="absolute bottom-6 left-6 z-25">
                <h3 className="text-white text-xl md:text-2xl font-bold drop-shadow-2xl mb-2 carousel-title">
                  {image.title}
                </h3>
                <p className="text-white/90 text-sm md:text-base drop-shadow-lg carousel-description">
                  {image.alt}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      <button onClick={goToPrevious} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 md:p-3 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110" aria-label="Previous image">
        <svg className="w-4 h-4 md:w-5 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <button onClick={goToNext} className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 md:p-3 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110" aria-label="Next image">
        <svg className="w-4 h-4 md:w-5 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 md:gap-3 z-30">
        {images.map((_, index) => (
          <button
            key={index}
            className={`transition-all duration-300 rounded-full hover:scale-110 ${
              index === current ? "w-6 md:w-8 h-2 md:h-3 bg-white shadow-lg" : "w-2 md:w-3 h-2 md:h-3 bg-white/50 hover:bg-white/75"
            }`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <div className="absolute top-4 right-4 z-30 bg-black/30 backdrop-blur-sm rounded-full px-3 py-1 text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {current + 1} / {images.length}
      </div>
    </section>
  );
};

// --- Fitur Unggulan Component ---
const FiturUnggulan = () => {
  const features = [
    { icon: faShieldHalved, title: "Keamanan Data Tinggi", description: "Perlindungan data dengan enkripsi tingkat tinggi dan akses terbatas sesuai dengan peran pengguna.", color: "from-blue-500 to-blue-600", bgColor: "group-hover:bg-blue-50" },
    { icon: faSitemap, title: "Penilaian Hirarki", description: "Sistem penilaian berdasarkan struktur tim yang memungkinkan evaluasi dari berbagai tingkat jabatan.", color: "from-green-500 to-green-600", bgColor: "group-hover:bg-green-50" },
    { icon: faFileLines, title: "Riwayat & Laporan", description: "Akses lengkap ke riwayat penilaian dan laporan analitis untuk pengambilan keputusan yang lebih baik.", color: "from-purple-500 to-purple-600", bgColor: "group-hover:bg-purple-50" },
    { icon: faUserShield, title: "Login Terverifikasi", description: "Sistem login yang terintegrasi dengan email resmi BPS untuk memastikan keamanan akses.", color: "from-orange-500 to-orange-600", bgColor: "group-hover:bg-orange-50" },
  ];

  return (
    <section className="w-full py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-4xl font-extrabold text-[#253d90] mb-6">Fitur Unggulan</h3>
          <div className="w-24 h-1 bg-gradient-to-r from-[#253d90] to-[#4f82c4] mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-700 text-lg lg:text-xl max-w-4xl mx-auto leading-relaxed">
            Sistem evaluasi kinerja modern yang dirancang khusus untuk kebutuhan BPS Kota Semarang 
            dengan teknologi terdepan dan keamanan tingkat enterprise.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`group bg-white/70 backdrop-blur-md p-6 lg:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/50 hover:border-white/70 hover:-translate-y-2 ${feature.bgColor}`}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} mb-6 text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <FontAwesomeIcon icon={feature.icon} className="text-2xl" />
              </div>
              
              <h4 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-[#253d90] transition-colors duration-300">
                {feature.title}
              </h4>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Cara Kerja Sistem Component ---
const CaraKerjaSistem = () => {
  const steps = [
    { icon: faCircleCheck, title: "Login", description: "Masuk dengan akun email BPS Anda yang telah terverifikasi untuk mengakses sistem.", color: "from-blue-500 to-blue-600" },
    { icon: faCloudArrowUp, title: "Pilih Survei", description: "Pilih program survei atau sensus yang akan dievaluasi dari daftar yang tersedia.", color: "from-green-500 to-green-600" },
    { icon: faClipboardCheck, title: "Nilai", description: "Berikan penilaian objektif berdasarkan kriteria yang telah ditetapkan dengan mudah.", color: "from-purple-500 to-purple-600" },
    { icon: faChartLine, title: "Lihat Laporan", description: "Akses laporan komprehensif dan analisis untuk mendukung pengambilan keputusan.", color: "from-orange-500 to-orange-600" },
  ];

  return (
    <section className="w-full py-16 lg:py-20 bg-white/40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-4xl font-extrabold text-[#253d90] mb-6">Cara Kerja Sistem</h3>
          <div className="w-24 h-1 bg-gradient-to-r from-[#253d90] to-[#4f82c4] mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-700 text-lg lg:text-xl max-w-4xl mx-auto leading-relaxed">
            Proses penilaian yang simpel dan efisien, menggantikan Google Forms dengan solusi 
            yang lebih aman, terintegrasi, dan mudah digunakan.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="relative mb-8">
                {/* Connection line for larger screens */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-12 xl:w-16 h-0.5 bg-gradient-to-r from-[#253d90] to-[#4f82c4] opacity-60"></div>
                )}
                
                <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-all duration-300 group-hover:shadow-2xl`}>
                  <FontAwesomeIcon icon={step.icon} className="text-3xl" />
                </div>
                
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-br from-[#253d90] to-[#4f82c4] flex items-center justify-center text-white font-bold text-sm shadow-lg border-2 border-white">
                  {index + 1}
                </div>
              </div>
              
              <h4 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-[#253d90] transition-colors duration-300">
                {step.title}
              </h4>
              
              <p className="text-gray-600 leading-relaxed max-w-xs">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Main HomePage Component ---
const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>SiTuguMuda - Kanal Evaluasi Performa Mitra Statistik</title>
        <meta name="description" content="Sistem evaluasi kinerja modern untuk BPS Kota Semarang yang aman, terintegrasi, dan mudah digunakan." />
      </Helmet>

      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <div
          className="selection:bg-blue-300 selection:text-[#4e4e4e] relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #e6f3ff 0%, #f8fbff 50%, #ffffff 100%)",
          }}
        >
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-10 left-10 w-32 h-32 bg-blue-200/20 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-24 h-24 bg-indigo-200/20 rounded-full blur-lg animate-pulse" style={{animationDelay: '1s'}}></div>
            <div className="absolute top-1/3 right-10 w-16 h-16 bg-sky-200/30 rounded-full blur-md animate-pulse" style={{animationDelay: '0.5s'}}></div>
            <div className="absolute top-20 right-1/4 w-20 h-20 bg-blue-100/30 rounded-full blur-lg animate-pulse" style={{animationDelay: '1.5s'}}></div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center relative z-10">
              {/* Left Content */}
              <section className="flex-1 flex flex-col gap-8">
                <Link to={"/#"} className="group w-fit">
                  <img
                        className="w-60 cursor-pointer transition-transform duration-300 hover:scale-105"                  
                          src="/logos/bps_logo/logo bps kota semarang hitam.png"
                    alt="BPS Logo"
                    onError={(e) => {
                      e.target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjg4IiBoZWlnaHQ9IjE5MiIgdmlld0JveD0iMCAwIDI4OCAxOTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyODgiIGhlaWdodD0iMTkyIiBmaWxsPSIjRjNGNEY2Ii8+CjxyZWN0IHg9IjY0IiB5PSI0OCIgd2lkdGg9IjE2MCIgaGVpZ2h0PSI5NiIgZmlsbD0iIzI1M0Q5MCIgcng9IjgiLz4KPHRleHQgeD0iMTQ0IiB5PSIxMDgiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZvbnQtd2VpZ2h0PSJib2xkIj5CUFM8L3RleHQ+Cjwvc3ZnPgo=";
                    }}
                  />
                </Link>

                <div className="flex flex-col gap-6">
                  <div>
                    <div className="relative mb-6">
                      <h1 className="text-4xl sm:text-5xl lg:text-6xl italic font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#253d90] via-[#3b5998] to-[#4f82c4] animate-fade-in-up drop-shadow-sm">
                        SiTuguMuda
                      </h1>
                      <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-[#253d90]/30 via-[#3b5998]/30 to-[#4f82c4]/30 rounded-full animate-pulse"></div>
                    </div>
                    <h2 className="text-[#253d90] font-bold text-xl sm:text-2xl lg:text-3xl drop-shadow-sm animate-fade-in-up leading-tight" style={{animationDelay: '0.2s'}}>
                      Kanal Evaluasi Performa
                      <br /> 
                      <span className="text-gray-600">Kualitas Mitra Statistik</span>
                    </h2>
                  </div>
                </div>

                <div className="bg-white/80 backdrop-blur-sm p-6 lg:p-8 rounded-2xl border border-blue-100 shadow-lg animate-fade-in-up" style={{animationDelay: '0.4s'}}>
                  <p className="text-base sm:text-lg leading-relaxed text-gray-700">
                    "<em className="text-[#253d90] font-semibold">SiTuguMuda</em>" adalah platform digital modern untuk evaluasi performa 
                    Mitra Statistik dengan sistem penyimpanan yang aman dan terintegrasi. 
                    Evaluasi dilakukan secara dua arah antara PML dan PPL setiap kegiatan survei 
                    atau sensus berakhir, memberikan transparansi dan akuntabilitas yang optimal.
                  </p>
                </div>

                <div className="animate-fade-in-up flex flex-col sm:flex-row gap-4" style={{animationDelay: '0.6s'}}>
                  <HomePageBtn hrefTo="/nilai" variant={"w-fit"} text="Mulai Penilaian" />
                </div>
              </section>

              {/* Right Content - Carousel */}
              <div className="w-full lg:flex-1 lg:max-w-lg">
                <CarouselHomePage />
              </div>
            </div>
          </div>
        </div>
        
        {/* Features Section */}
        <div className="bg-gradient-to-br from-gray-50 to-blue-50">
          <FiturUnggulan />
          <CaraKerjaSistem />
        </div>
      </main>

      <Footer />
      
      {/* Custom CSS for animations and styling */}
      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
        
        /* Enhanced text gradient effects */
        .text-transparent {
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* Smooth scrollbar styling */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f8fafc;
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #253d90, #4f82c4);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #1d2f70, #3b6ba3);
        }

        /* Enhanced focus styles for accessibility */
        *:focus {
          outline: 2px solid #253d90;
          outline-offset: 2px;
          border-radius: 4px;
        }

        /* Carousel specific classes for better readability */
        .carousel-slide.active {
          transform: scale(1);
          opacity: 1;
          z-index: 10;
        }

        .carousel-slide.inactive {
          transform: scale(1.05);
          opacity: 0;
          z-index: 0;
        }

        /* Performance optimization for animations */
        .carousel-image, .carousel-slide {
          will-change: transform, opacity;
          backface-visibility: hidden;
        }

        /* Enhanced button hover effects */
        .btn-primary {
          background: linear-gradient(135deg, #253d90 0%, #4f82c4 100%);
          transition: all 0.3s ease;
        }

        .btn-primary:hover {
          background: linear-gradient(135deg, #1d2f70 0%, #3b6ba3 100%);
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(37, 61, 144, 0.3);
        }

        /* Card hover effects */
        .feature-card {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .feature-card:hover {
          transform: translateY(-8px) scale(1.02);
        }

        /* Improved mobile responsiveness */
        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
            line-height: 1.1;
          }
          
          .hero-subtitle {
            font-size: 1.25rem;
            line-height: 1.3;
          }
        }

        /* Reduce motion for accessibility */
        @media (prefers-reduced-motion: reduce) {
          .animate-fade-in-up,
          .carousel-slide,
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }

        /* High contrast mode support */
        @media (prefers-contrast: high) {
          .bg-white40 {
            background-color: rgba(255, 255, 255, 0.95);
            border: 2px solid #000;
          }
          
          .text-gray-700 {
            color: #1a1a1a;
          }

          .text-gray-600 {
            color: #2a2a2a;
          }
        }

        /* Enhanced gradient animations */
        @keyframes gradient-shift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        .gradient-animated {
          background-size: 200% 200%;
          animation: gradient-shift 4s ease infinite;
        }

        /* Loading states */
        .loading-shimmer {
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }

        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        /* Enhanced card shadows */
        .card-shadow {
          box-shadow: 
            0 4px 6px -1px rgba(37, 61, 144, 0.1),
            0 2px 4px -1px rgba(37, 61, 144, 0.06);
        }

        .card-shadow:hover {
          box-shadow: 
            0 20px 25px -5px rgba(37, 61, 144, 0.15),
            0 10px 10px -5px rgba(37, 61, 144, 0.1);
        }

        /* Typography improvements */
        .text-balance {
          text-wrap: balance;
        }

        /* Interactive elements */
        .interactive-element {
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .interactive-element:hover {
          transform: translateY(-2px);
        }

        .interactive-element:active {
          transform: translateY(0);
        }

        /* Status indicators */
        .status-indicator {
          position: relative;
        }

        .status-indicator::after {
          content: '';
          position: absolute;
          top: -2px;
          right: -2px;
          width: 8px;
          height: 8px;
          background: linear-gradient(45deg, #10b981, #059669);
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.1);
          }
        }

        /* Modern glass morphism effects */
        .glass-morphism {
          background: rgba(255, 255, 255, 0.25);
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.18);
        }

        /* Improved link states */
        .nav-link {
          position: relative;
          overflow: hidden;
        }

        .nav-link::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #253d90, #4f82c4);
          transition: width 0.3s ease;
        }

        .nav-link:hover::before {
          width: 100%;
        }

        /* Print styles */
        @media print {
          .no-print {
            display: none !important;
          }
          
          * {
            color: #000 !important;
            background: #fff !important;
          }
        }
      `}</style>
    </>
  );
};

export default HomePage;