import { Helmet } from "react-helmet-async";
import { Link } from "react-router";
import HomePageBtn from "../components/buttons/HomePageBtn";

const HomePage = () => {
  return (
    <main>
      <Helmet>
        <title>App | Performa 360</title>
      </Helmet>
      <div
        className="selection:bg-blue-300 selection:text-[#131313] flex flex-col md:flex-row w-full min-h-screen p-5 sm:p-8 gap-5"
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
          <HomePageBtn hrefTo="/nilai" variant={"w-fit"} text="Nilai PPL" />
        </section>

        <section className="flex-1">
          <img
            style={{ aspectRatio: "2/1", height: "100%" }}
            className="object-cover rounded-2xl"
            src="/img/bps/depan_bpskotasemarang.jpeg"
            alt="BPS Kota Semarang"
          />
        </section>
      </div>
    </main>
  );
};

export default HomePage;
