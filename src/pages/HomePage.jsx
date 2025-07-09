import { Helmet } from "react-helmet-async";
import { Link } from "react-router";
import HomePageBtn from "../components/buttons/HomePageBtn";
import { useEffect, useState } from "react";

function CarouselHomePage() {
  const images = [
    "/img/bps/depan_bpskotasemarang.jpeg",
    "/img/bps/aulabps.jpeg",
    "/img/bps/bps_tampak_bawah_depan.jpg",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hidden md:block flex-1 relative overflow-hidden rounded-2xl">
      {images.map((src, index) => (
        <img
          key={index}
          src={src}
          alt={`Slide ${index}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          style={{ aspectRatio: "2/1" }}
        />
      ))}
    </section>
  );
}

const HomePage = () => {
  return (
    <main>
      <Helmet>
        <title>App | Performa 360</title>
      </Helmet>
      <div
        className="selection:bg-blue-300 selection:text-[#4e4e4e] flex flex-col md:flex-row w-full min-h-screen p-5 sm:p-8 gap-5"
        style={{
          background: "linear-gradient(to bottom, #bbdafe, #fcfdfe)",
        }}
      >
        <section className="flex-1 flex flex-col gap-5">
          <Link to={"/#"}>
            <img
              className="w-60 cursor-pointer"
              src="/logos/bps_logo/logo bps kota semarang hitam.png"
              alt="BPS Logo"
            />
          </Link>

          <div className="mt-2 sm:mt-6 md:mt-10 flex flex-col gap-1.5">
            <h1 className="text-5xl italic font-extrabold text-white orange-stroke">
              PERFORMA 360
            </h1>
            <h2 className="text-[#253d90] font-bold text-2xl">
              Kanal Evaluasi Performa
              <br /> Kualitas Mitra Statistik
            </h2>
            <div
              style={{
                height: "16px",
                width: "150px",
                background:
                  "linear-gradient(to right, #f5d578, #ddb535, #f5d578)",
                borderRadius: "8px",
              }}
            />
          </div>

          <p className="w-11/12 text-base">
            "<i>Performa 360</i>" adalah wadah untuk melakukan evaluasi performa
            Mitra Statistik agar riwayat kinerjanya tersimpan dengan baik.
            Evaluasi dilakukan setiap kegiatan survei atau sensus berakhir
            dengan melakukan evaluasi dua arah, yaitu PML menilai masing-masing
            PPL yang dibawahi dan PPL menilai PML yang menjadi koordinatornya.
          </p>
          <HomePageBtn hrefTo="/nilai" variant={"w-fit"} text="Mulai Penilaian" />
        </section>

        <CarouselHomePage />
      </div>
    </main>
  );
};

export default HomePage;
