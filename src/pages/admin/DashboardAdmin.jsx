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
import { GetAllActivity } from "../../utils/Activity";
import { GetAllSurveys } from "../../api/survei/Survei";
import { GetAllUsers } from "../../api/users/Users";
import { GetAllAssessment } from "../../api/assessment/AssessmentData";
import { toast } from "react-toastify";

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
  const [surveyData, setSurveyData] = useState([]);
  const [usersData, setUsersData] = useState([]);
  const [assessmentData, setAssessmentData] = useState([]);

  const [showAllActivity, setShowAllActivity] = useState(false);

  const allActivity = GetAllActivity();
  const visibleActivity = showAllActivity ? allActivity : allActivity.slice(0, 5);

  useEffect(() => {
    const fetchDataStat = async () => {
      try {
        setIsStatBoxLoading(true);
        const dataSurveys = await GetAllSurveys();
        const dataUsers = await GetAllUsers();
        const dataAssessment = await GetAllAssessment();

        const currentDate = new Date();
        const currentMonth = currentDate.getMonth(); // 0-based (Januari = 0)
        const currentYear = currentDate.getFullYear();

        // Cek keamanan struktur dan isi
        const filteredAssessment = Array.isArray(dataAssessment)
          ? dataAssessment.filter((item) => {
            const createdAt = new Date(item?.createdAt);
            return (
              createdAt instanceof Date &&
              !isNaN(createdAt) &&
              createdAt.getMonth() === currentMonth &&
              createdAt.getFullYear() === currentYear
            );
          })
          : [];


        setSurveyData(dataSurveys);
        setUsersData(dataUsers);
        setAssessmentData(filteredAssessment);
      } catch (err) {
        console.error(err.message);
        toast.error(`Gagal memuat ringkasan statistik`, {
          position: "bottom-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });

      } finally {
        setIsStatBoxLoading(false);
      }
    };

    fetchDataStat();
  }, []);

  return (
    <AppLayout page="Dashboard" title="Dashboard">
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
                  value={surveyData?.length || 0}
                  subtitle="Semua waktu"
                  icon={<DescriptionOutlined sx={{ color: "#1643F3" }} />}
                  color="#1643F3"
                />
                <StatBox
                  title="Total Penilaian"
                  value={assessmentData?.length || 0}
                  subtitle="Bulan ini"
                  icon={<SummarizeOutlined sx={{ color: "#15A961" }} />}
                  color="#15A961"
                />
                <StatBox
                  title="Total Anggota"
                  value={usersData?.length || 0}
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
              hrefTo="survei"
              color="#1643F3"
              icon={<DescriptionOutlined sx={{ color: "#1643F3" }} />}
            />
            <QuickAccessBox
              title="Manajemen Data Penilaian"
              desc="Kelola dan atur data penilaian"
              actText="Kelola Data Penilaian"
              hrefTo="data-penilaian"
              color="#E1B905"
              icon={<SummarizeOutlined sx={{ color: "#E1B905" }} />}
            />
            <QuickAccessBox
              title="Tambah Survei Baru"
              desc="Mulai survei baru melalui formulir pembuatan."
              actText="Tambah survei"
              hrefTo="survei/tambah"
              color="#0080E8"
              icon={<NoteAddOutlined sx={{ color: "#0080E8" }} />}
            />
            <QuickAccessBox
              title="Manajemen Semua Pengguna"
              desc="Kelola dan atur semua pengguna"
              actText="Kelola Pengguna"
              hrefTo="pengguna"
              color="#15A961"
              icon={<PeopleOutline sx={{ color: "#15A961" }} />}
            />
          </div>
        </SectionDashboard>

        <SectionDashboard title="Aktivitas Terbaru">
          <div className="w-full bg-white rounded-md flex flex-col">
            {allActivity.length === 0 ? (
              <div className="text-center text-gray-500 text-sm py-6">
                Belum ada aktivitas terbaru.
              </div>
            ) : (
              <>
                {visibleActivity.map((item, idx) => (
                  <LastActivityBox
                    key={idx}
                    title={item.title}
                    desc={item.desc}
                    date={item.date}
                    type={item.type}
                    color={
                      item.type === 'profil'
                        ? '#3b82f6'
                        : item.type === 'survei'
                          ? '#10b981'
                          : item.type === 'anggota'
                            ? '#f59e0b'
                            : item.type === 'data'
                              ? '#6366f1'
                              : '#6b7280'
                    }
                  />
                ))}

                {allActivity.length > 5 && (
                  <button
                    onClick={() => setShowAllActivity(true)}
                    className="text-blue-600 hover:bg-gray-200 py-3 w-full text-sm mt-3 self-center"
                  >
                    {showAllActivity ? "Semua aktivitas sudah ditampilkan" : "Tampilkan semua aktivitas"}
                  </button>
                )}
              </>
            )}
          </div>
        </SectionDashboard>

      </div>
    </AppLayout>
  );
};

export default DashboardAdmin;
