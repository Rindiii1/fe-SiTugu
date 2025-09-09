import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import AppLayout from "../../layouts/admin/AdminLayout";
import { GetAllActivity } from "../../utils/Activity";
import { GetSurveyByMe } from "../../api/survei/Survei";
import { GetAssessmentByMeAndSurveyId } from "../../api/assessment/AssessmentData";
import { 
    AssignmentOutlined, 
    AssignmentTurnedInOutlined, 
    DescriptionOutlined, 
    SummarizeOutlined,
    ArrowForward
} from "@mui/icons-material";

// UI: Komponen Kartu Statistik yang Didesain Ulang
const StatCard = ({ icon, title, value, subtitle, colorClass, loading }) => {
    if (loading) {
        return (
            <div className="bg-white p-6 rounded-xl shadow-sm animate-pulse">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gray-200"></div>
                    <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-5 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${colorClass.bg}`}>
                <div className={`text-2xl ${colorClass.text}`}>{icon}</div>
            </div>
            <div>
                {/* WARNA: Teks judul kartu dibuat lebih gelap agar mudah dibaca */}
                <p className="text-sm text-slate-500 font-medium">{title}</p>
                <p className="text-2xl font-bold text-slate-800">{value}</p>
                <p className="text-xs text-slate-400">{subtitle}</p>
            </div>
        </div>
    );
};

// UI: Komponen Kartu Aksi Cepat yang Didesain Ulang
const ActionCard = ({ icon, title, desc, hrefTo, colorClass }) => (
    <Link to={hrefTo} className="group bg-white p-6 rounded-xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${colorClass.bg}`}>
            <div className={`text-xl ${colorClass.text}`}>{icon}</div>
        </div>
        <h3 className="font-semibold text-slate-800 mb-1">{title}</h3>
        <p className="text-sm text-slate-500 mb-4">{desc}</p>
        {/* WARNA: Teks link dibuat lebih kontras */}
        <span className="font-semibold text-sm text-blue-700 flex items-center gap-2">
            Link to
            <ArrowForward sx={{ fontSize: 16 }} className="transform group-hover:translate-x-1 transition-transform duration-300" />
        </span>
    </Link>
);

// UI: Komponen Item Aktivitas yang Didesain Ulang
const ActivityItem = ({ title, desc, date, type, colorClass }) => (
    <div className="flex items-start gap-4 p-4 transition-colors hover:bg-slate-50">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-1 ${colorClass.bg}`}>
            <div className={`text-xl ${colorClass.text}`}>{
                type === 'survei' ? <DescriptionOutlined sx={{ fontSize: 20 }}/> :
                type === 'penilaian' ? <SummarizeOutlined sx={{ fontSize: 20 }}/> :
                <AssignmentOutlined sx={{ fontSize: 20 }}/>
            }</div>
        </div>
        <div className="flex-1">
            <p className="font-semibold text-sm text-slate-800">{title}</p>
            <p className="text-sm text-slate-500">{desc}</p>
            <p className="text-xs text-slate-400 mt-1">{date}</p>
        </div>
    </div>
);


export const DashboardPage = () => {
    const [isStatBoxLoading, setIsStatBoxLoading] = useState(true);
    const [showAllActivity, setShowAllActivity] = useState(false);
    const [totalSurvei, setTotalSurvei] = useState(0);
    const [totalPenilaian, setTotalPenilaian] = useState(0);

    const allActivity = GetAllActivity();
    const visibleActivity = showAllActivity ? allActivity : allActivity.slice(0, 5);

    const fetchDataStat = async () => {
        setIsStatBoxLoading(true);
        try {
            const dataSurveys = await GetSurveyByMe();
            setTotalSurvei(dataSurveys.length);
            setTotalPenilaian(0);
        } catch (err) {
            console.error(err.message);
            toast.error(`Gagal memuat ringkasan statistik`);
        } finally {
            setIsStatBoxLoading(false);
        }
    };

    useEffect(() => {
        fetchDataStat();
    }, []);

    const SectionDashboard = ({ title, children }) => (
        <section className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-slate-700">{title}</h2>
            {children}
        </section>
    );

    return (
        <AppLayout page="Dashboard" title="Dashboard">
            <div className="flex flex-col gap-8">
                {/* --- WELCOME BANNER --- */}
                {/* WARNA: Menggunakan warna biru yang lebih gelap dan profesional */}
                <div className="p-6 rounded-xl bg-gradient-to-r from-slate-800 to-gray-900 text-white shadow-lg">
    <h1 className="text-2xl font-bold">Selamat Datang Di Halaman Dashboard</h1>
    <p className="text-slate-300 mt-1">Berikut adalah ringkasan aktivitas Anda bulan ini.</p>
</div>

                {/* --- RINGKASAN STATISTIK --- */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* WARNA: Menggunakan palet warna yang lebih harmonis */}
                    <StatCard
                        title="Total Survei"
                        value={totalSurvei}
                        subtitle="Survei yang diikuti"
                        icon={<DescriptionOutlined />}
                        colorClass={{ bg: 'bg-blue-100', text: 'text-blue-600' }}
                        loading={isStatBoxLoading}
                    />
                    <StatCard
                        title="Total Penilaian"
                        value={totalPenilaian}
                        subtitle="Bulan ini"
                        icon={<SummarizeOutlined />}
                        colorClass={{ bg: 'bg-emerald-100', text: 'text-emerald-600' }}
                        loading={isStatBoxLoading}
                    />
                
                </div>

                {/* --- LAYOUT UTAMA (2 Kolom) --- */}
                <div className="grid lg:grid-cols-3 gap-8 items-start">
                    
                    {/* KOLOM KIRI: AKSES CEPAT */}
                    <div className="lg:col-span-1 flex flex-col gap-6">
                        <SectionDashboard title={"Akses Cepat"}>
                            <ActionCard
                                title="Mulai Penilaian"
                                desc="Saatnya memulai penilaian baru"
                                hrefTo="/nilai"
                                colorClass={{ bg: 'bg-blue-100', text: 'text-blue-600' }}
                                icon={<AssignmentOutlined />}
                            />
                            <ActionCard
                                title="Lihat Hasil Penilaian"
                                desc="Lihat detail hasil penilaian Anda"
                                hrefTo="/hasil"
                                colorClass={{ bg: 'bg-emerald-100', text: 'text-emerald-600' }}
                                icon={<AssignmentTurnedInOutlined />}
                            />
                        </SectionDashboard>
                    </div>

                    {/* KOLOM KANAN: AKTIVITAS TERBARU */}
                    <div className="lg:col-span-2">
                        <SectionDashboard title="Aktivitas Terbaru">
                            <div className="w-full bg-white rounded-xl shadow-sm border border-gray-100">
                                {allActivity.length === 0 ? (
                                    <div className="text-center text-slate-500 text-sm py-10">
                                        Belum ada aktivitas terbaru.
                                    </div>
                                ) : (
                                    <div className="divide-y divide-gray-100">
                                        {visibleActivity.map((item, idx) => (
                                            <ActivityItem
                                                key={idx}
                                                title={item.title}
                                                desc={item.desc}
                                                date={item.date}
                                                type={item.type}
                                                // WARNA: Menggunakan palet yang sama dengan StatCard
                                                colorClass={{ 
                                                    bg: item.type === 'profil' ? 'bg-blue-100' :
                                                        item.type === 'survei' ? 'bg-emerald-100' :
                                                        item.type === 'anggota' ? 'bg-amber-100' :
                                                        item.type === 'data' ? 'bg-indigo-100' :
                                                        'bg-slate-100',
                                                    text: item.type === 'profil' ? 'text-blue-600' :
                                                          item.type === 'survei' ? 'text-emerald-600' :
                                                          item.type === 'anggota' ? 'text-amber-600' :
                                                          item.type === 'data' ? 'text-indigo-600' :
                                                          'text-slate-600'
                                                }}
                                            />
                                        ))}
                                        {allActivity.length > 5 && (
                                            <button
                                                onClick={() => setShowAllActivity(!showAllActivity)}
                                                className="text-blue-700 hover:bg-slate-100 py-3 w-full text-sm font-semibold transition-colors duration-200 rounded-b-xl"
                                            >
                                                {showAllActivity ? "Tampilkan lebih sedikit" : "Tampilkan semua"}
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>
                        </SectionDashboard>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};