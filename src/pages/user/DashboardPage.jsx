import { useEffect, useState } from "react";
import { QuickAccessBox } from "../../components/box/QuickAccessBox";
import { StatBox, StatBoxLoading } from "../../components/box/StatBox";
import AppLayout from "../../layouts/admin/AdminLayout"
import { AssessmentOutlined, AssignmentOutlined, AssignmentTurnedInOutlined, DescriptionOutlined, SummarizeOutlined } from "@mui/icons-material";
import { GetAllActivity } from "../../utils/Activity";
import { LastActivityBox } from "../../components/box/LastActivityBox";
import { GetSurveyByMe } from "../../api/survei/Survei";
import { GetAssessmentByMeAndSurveyId } from "../../api/assessment/AssessmentData";
import { toast } from "react-toastify";

export const DashboardPage = () => {
    const [isStatBoxLoading, setIsStatBoxLoading] = useState(true);
    const [showAllActivity, setShowAllActivity] = useState(false);
    const allActivity = GetAllActivity();
    const visibleActivity = showAllActivity ? allActivity : allActivity.slice(0, 5);

    // State baru yang sebelumnya belum ada
    const [surveyData, setSurveyData] = useState([]);
    const [assessmentData, setAssessmentData] = useState([]);
    const [totalSurvei, setTotalSurvei] = useState(0);
    const [totalPenilaian, setTotalPenilaian] = useState(0);

    const fetchDataStat = async () => {
        try {
            setIsStatBoxLoading(true);

            // 1. Ambil survei
            const dataSurveys = await GetSurveyByMe();
            const surveyIds = dataSurveys.map((survey) => survey.id);

            // 2. Ambil semua penilaian dari semua survei
            const assessments = await Promise.all(
                surveyIds.map((id) => GetAssessmentByMeAndSurveyId(id))
            );
            const mergedAssessments = assessments.flat();

            // 3. Filter hanya untuk bulan & tahun ini (opsional)
            const currentDate = new Date();
            const currentMonth = currentDate.getMonth();
            const currentYear = currentDate.getFullYear();

            const filteredAssessment = mergedAssessments.filter((item) => {
                const createdAt = new Date(item?.createdAt);
                return (
                    createdAt instanceof Date &&
                    !isNaN(createdAt) &&
                    createdAt.getMonth() === currentMonth &&
                    createdAt.getFullYear() === currentYear
                );
            });

            // 4. Set data
            setSurveyData(dataSurveys);
            setAssessmentData(filteredAssessment);
            setTotalSurvei(dataSurveys.length);
            setTotalPenilaian(filteredAssessment.length);
        } catch (err) {
            console.error(err.message);
            toast.error(`Gagal memuat ringkasan statistik`, {
                position: "bottom-right",
                autoClose: 1000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
        } finally {
            setIsStatBoxLoading(false);
        }
    };

    useEffect(() => {
        fetchDataStat();
    }, []);

    const SectionDashboard = ({ title, children }) => (
        <section className="flex flex-col gap-3">
            <h2 className="mx-3 sm:mx-0">{title}</h2>
            {children}
        </section>
    );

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
                                    value={totalSurvei}
                                    subtitle="Survei yang diikuti"
                                    icon={<DescriptionOutlined sx={{ color: "#1643F3" }} />}
                                    color="#1643F3"
                                />
                                <StatBox
                                    title="Total Penilaian"
                                    value={totalPenilaian}
                                    subtitle="Semua survei"
                                    icon={<SummarizeOutlined sx={{ color: "#15A961" }} />}
                                    color="#15A961"
                                />
                            </>
                        )}
                    </div>
                </SectionDashboard>

                <SectionDashboard title={"Akses Cepat"}>
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-2 md:gap-3 lg:gap-5">
                        <QuickAccessBox
                            title="Penilaian"
                            desc="Saatnya untuk memulai penilaian"
                            actText="Mulai Penilaian"
                            hrefTo="/nilai"
                            color="#E1B905"
                            icon={<AssignmentOutlined sx={{ color: "#E1B905" }} />}
                        />
                        <QuickAccessBox
                            title="Hasil Penilaian"
                            desc="Lihat detail hasil penilaian"
                            actText="Lihat Penilaian"
                            hrefTo="/hasil"
                            color="#1643F3"
                            icon={<AssignmentTurnedInOutlined sx={{ color: "#1643F3" }} />}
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
    )
}