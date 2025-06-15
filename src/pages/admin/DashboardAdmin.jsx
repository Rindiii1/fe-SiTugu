import {
  DescriptionOutlined,
  PeopleOutline,
  SummarizeOutlined,
} from "@mui/icons-material";
import AppLayout from "../../layouts/admin/AdminLayout";
import { StatBox } from "../../components/box/StatBox";

const SectionDashboard = ({ title, children }) => {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="mx-3 sm:mx-0">{title}</h2>
      {children}
    </section>
  );
};

const DashboardAdmin = () => {
  return (
    <AppLayout page="Dashboard">
      <div className="flex flex-col gap-5">
        <SectionDashboard title={"Ringkasan Statistik"}>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-2 md:gap-3 lg:gap-5">
            <StatBox
              title="Total Survei"
              value={5}
              subtitle="Semua waktu"
              icon={<DescriptionOutlined />}
              color="#1643F3"
            />
            <StatBox
              title="Total Penilaian"
              value={12}
              subtitle="Bulan ini"
              icon={<SummarizeOutlined />}
              color="#15A961"
            />
            <StatBox
              title="Total Anggota"
              value={176}
              subtitle="Semua role"
              icon={<PeopleOutline />}
              color="#E1B905"
            />
          </div>
        </SectionDashboard>

        <SectionDashboard title={"Akses Cepat"}>
          <div className="flex flex-col gap-4 bg-white py-4 px-5 rounded-lg">
            <div
          className="w-fit h-fit rounded-full p-2.5"
          style={{ backgroundColor: `#1643F326` }} // 26 = 15% opacity in hex
        >
            <DescriptionOutlined />
        </div>
        <div>
            <h2 className="text-base font-semibold">Manajemen Survei</h2>
            <p className="opacity-80 text-sm">Buat, ubah dan manajemen survei</p>
        </div>
        <div className="text-primary text-sm">
            Lihat survei
        </div>
          </div>
        </SectionDashboard>
      </div>
    </AppLayout>
  );
};

export default DashboardAdmin;
