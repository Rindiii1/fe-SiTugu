import {
  DescriptionOutlined,
  NoteAddOutlined,
  PeopleOutline,
  SummarizeOutlined,
} from "@mui/icons-material";
import AppLayout from "../../layouts/admin/AdminLayout";
import { StatBox, StatBoxLoading } from "../../components/box/StatBox";
import { Link } from "react-router";
import { QuickAccessBox } from "../../components/box/QuickAccessBox";
import { LastActivityBox } from "../../components/box/LastActivityBox";
import { useEffect, useState } from "react";

const SectionDashboard = ({ title, children }) => {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="mx-3 sm:mx-0">{title}</h2>
      {children}
    </section>
  );
};

const DashboardAdmin = () => {
  const [isStatBoxLoading, setIsStatBoxLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsStatBoxLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <AppLayout page="Dashboard">
      <div className="flex flex-col gap-10">
        <SectionDashboard title={"Ringkasan Statistik"}>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-2 md:gap-3 lg:gap-5">
            {isStatBoxLoading ? (
              <>
                <StatBoxLoading />
                <StatBoxLoading />
                <StatBoxLoading />
              </>
            ) : (
              <>
                <StatBox
                  title="Total Survei"
                  value={5}
                  subtitle="Semua waktu"
                  icon={<DescriptionOutlined sx={{ color: "#1643F3" }} />}
                  color="#1643F3"
                />
                <StatBox
                  title="Total Penilaian"
                  value={12}
                  subtitle="Bulan ini"
                  icon={<SummarizeOutlined sx={{ color: "#15A961" }} />}
                  color="#15A961"
                />
                <StatBox
                  title="Total Anggota"
                  value={176}
                  subtitle="Semua role"
                  icon={<PeopleOutline sx={{ color: "#E1B905" }} />}
                  color="#E1B905"
                />
              </>
            )}
          </div>
        </SectionDashboard>

        <SectionDashboard title={"Akses Cepat"}>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-2 md:gap-3 lg:gap-5">
            <QuickAccessBox
              title="Manajemen Survei"
              desc="Buat, ubah dan manajemen survei"
              actText="Lihat survei"
              hrefTo="/survei"
              color="#1643F3"
              icon={<DescriptionOutlined sx={{ color: "#1643F3" }} />}
            />
            <QuickAccessBox
              title="Manajemen Anggota Survei"
              desc="Kelola dan atur struktur tim survei"
              actText="Kelola"
              hrefTo="/anggota"
              color="#E1B905"
              icon={<PeopleOutline sx={{ color: "#E1B905" }} />}
            />
            <QuickAccessBox
              title="Tambah Survei Baru"
              desc="Mulai survei baru melalui formulir pembuatan."
              actText="Tambah survei"
              hrefTo="/anggota"
              color="#0080E8"
              icon={<NoteAddOutlined sx={{ color: "#0080E8" }} />}
            />
          </div>
        </SectionDashboard>

        <SectionDashboard title={"Aktivitas Terbaru"}>
          <div className="w-full bg-[#fff] rounded-md flex flex-col">
            <LastActivityBox 
            title={"Berhasil membuat survei baru"}
            desc={"Survei - Sakernas 2025"}
            icon={<DescriptionOutlined sx={{ color: "#1643F3" }} />}
            date={"Senin, 16 Juni 2025"}
            color={"#1643F3"}
            />
            <LastActivityBox 
            title={"Berhasil membuat survei baru"}
            desc={"Survei - Sakernas 2025"}
            icon={<DescriptionOutlined sx={{ color: "#1643F3" }} />}
            date={"Senin, 16 Juni 2025"}
            color={"#1643F3"}
            />
          </div>
        </SectionDashboard>
      </div>
    </AppLayout>
  );
};

export default DashboardAdmin;
