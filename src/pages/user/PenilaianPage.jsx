import { Stepper, Step, StepLabel, Card, CardContent, Typography, Box, Chip } from "@mui/material";
import { useEffect, useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { InfoIcon, StarIcon } from "lucide-react";

import SelectSurvey from "../../components/form/assessment-form/SelectSurvey";
import SelectPerson from "../../components/form/assessment-form/SelectPerson";
import AssessmentStep from "../../components/form/assessment-form/AssessmentStep";
import AppLayout from "../../layouts/admin/AdminLayout";
import { CONFIG } from "../../config/main.config";
import { AddActivity } from "../../utils/Activity";
import { AddManyAssessment } from "../../api/assessment/AssessmentData";
import { GetSurveyByMe, GetSurveyById } from "../../api/survei/Survei";
import { AuthContext } from "../../context/AuthContext";
import { UtilityContext } from "../../context/UtilityContext";
// Rating Categories Component 
const RatingCategories = () => {
    const categories = [
        { label: "Sangat Baik", range: "91-100", color: "success", bgColor: "bg-green-50", textColor: "text-green-800", borderColor: "border-green-200" },
        { label: "Baik", range: "81-90", color: "info", bgColor: "bg-blue-50", textColor: "text-blue-800", borderColor: "border-blue-200" },
        { label: "Cukup", range: "71-80", color: "warning", bgColor: "bg-yellow-50", textColor: "text-yellow-800", borderColor: "border-yellow-200" },
        { label: "Kurang", range: "61-70", color: "warning", bgColor: "bg-orange-50", textColor: "text-orange-800", borderColor: "border-orange-200" },
        { label: "Sangat Kurang", range: "<61", color: "error", bgColor: "bg-red-50", textColor: "text-red-800", borderColor: "border-red-200" }
    ];

    return (
        <Card className="mb-6 shadow-lg border-0">
            <CardContent className="p-6">
                {/* Judul */}
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                        <InfoIcon className="w-5 h-5 text-blue-600" />
                    </div>
                    <Typography 
    variant="h6" 
    className="font-extrabold text-[#3A4374] text-lg tracking-wide"
    style={{ fontFamily: 'Poppins, sans-serif' }}
>
    <strong>Kategori Nilai Sebagai Berikut:</strong>
</Typography>

                </div>
                
                {/* Kartu kategori */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {categories.map((category, index) => (
                        <div
                            key={index}
                            className={`${category.bgColor} ${category.borderColor} border-2 rounded-xl p-4 transition-all duration-300 hover:shadow-md hover:scale-105`}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <StarIcon className={`w-4 h-4 ${category.textColor}`} />
                                <Chip 
                                    label={category.range} 
                                    size="small"
                                    className={`${category.textColor} font-bold`}
                                    variant="outlined"
                                />
                            </div>
                            <Typography 
                                variant="h6" 
                                className={`${category.textColor} font-bold text-center text-sm`}
                            >
                                <strong>{category.label}</strong>
                            </Typography>
                        </div>
                    ))}
                </div>
                
                {/* Catatan panduan */}
                <Box className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <Typography 
                        variant="body1" 
                        className="text-gray-800 text-center block font-bold text-base"
                    >
                        💡 <strong>Gunakan kategori di atas sebagai panduan dalam memberikan penilaian yang objektif dan adil</strong> 
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    );
};


export const PenilaianPage = () => {
    const [currentStep, setCurrentStep] = useState(() => {
        const draft = localStorage.getItem(CONFIG.DRAFT_PENILAIAN);
        return draft ? 3 : 1;
    });

    const [surveys, setSurveys] = useState([]);
    const [peopleData, setPeopleData] = useState([]);
    const [selectedSurveyDetails, setSelectedSurveyDetails] = useState(null);

    const currentUser = useMemo(() => JSON.parse(localStorage.getItem(CONFIG.DATA_USER)), []);
    const currentUserId = currentUser?.id || 0;

    const {
        control,
        handleSubmit,
        trigger,
        getValues,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

    const selectedIds = watch("person") || [];
    const selectedPeople = peopleData.filter((p) => selectedIds.includes(p.id));

    // Fetch surveys on component mount
    useEffect(() => {
        const fetchMySurveys = async () => {
            try {
                const data = await GetSurveyByMe();
                setSurveys(data || []);
            } catch (error) {
                console.error("Gagal mengambil daftar survei:", error.message);
                toast.error("Gagal mengambil daftar survei.");
            }
        };
        fetchMySurveys();

        const draft = localStorage.getItem(CONFIG.DRAFT_PENILAIAN);
        if (draft) {
            Swal.fire({
                icon: "info",
                title: "Draft Ditemukan",
                text: "Melanjutkan penilaian dari draft sebelumnya.",
                timer: 1500,
                showConfirmButton: false,
                customClass: {
                    popup: 'rounded-xl shadow-2xl',
                    title: 'text-gray-800 font-bold',
                    content: 'text-gray-600'
                }
            });
        }
    }, []);

    // Fetch people data based on selected survey and user role
    useEffect(() => {
        if (!selectedSurveyDetails || !currentUserId) return;

        const allMembers = selectedSurveyDetails.anggota_surveys || [];
        const hierarchies = selectedSurveyDetails.hirarkis || [];
        const isSystemAdmin = currentUser?.role === 'Admin';
        
        let assessablePeopleIds = new Set();
        let notificationMessage = "";

        if (isSystemAdmin) {
            allMembers.forEach(member => {
                if (member.id_user !== currentUserId) {
                    assessablePeopleIds.add(member.id_user);
                }
            });
            notificationMessage = `Sebagai Admin, Anda dapat menilai ${assessablePeopleIds.size} anggota lainnya.`;
        } else {
            const currentUserMemberInfo = allMembers.find(m => m.id_user === currentUserId);
            const currentUserRole = currentUserMemberInfo?.role_di_survey;

            switch (currentUserRole) {
                case "Penanggung Jawab": {
                    allMembers.forEach(member => {
                        if (member.id_user !== currentUserId) {
                            assessablePeopleIds.add(member.id_user);
                        }
                    });
                    notificationMessage = "Anda dapat menilai semua anggota survei ini.";
                    break;
                }
                case "Pengawas": {
                    const myBawahanIds = hierarchies
                        .filter(h => h.id_atasan === currentUserId)
                        .map(h => h.id_bawahan);
    
                    const pencacahBawahan = allMembers.filter(m =>
                        myBawahanIds.includes(m.id_user) && m.role_di_survey === 'Pencacah'
                    );
                    pencacahBawahan.forEach(p => assessablePeopleIds.add(p.id_user));
                    notificationMessage = `Anda dapat menilai ${pencacahBawahan.length} Pencacah yang berada di bawah pengawasan Anda.`;
                    break;
                }
                case "Pencacah": {
                    const myAtasanIds = hierarchies
                        .filter(h => h.id_bawahan === currentUserId)
                        .map(h => h.id_atasan);
    
                    const pengawasAtasan = allMembers.filter(m =>
                        myAtasanIds.includes(m.id_user) && m.role_di_survey === 'Pengawas'
                    );
                    pengawasAtasan.forEach(p => assessablePeopleIds.add(p.id_user));
                    notificationMessage = `Anda dapat menilai ${pengawasAtasan.length} Pengawas Anda.`;
                    break;
                }
                default:
                    setPeopleData([]);
                    Swal.fire({
                        icon: "info",
                        title: "Tidak Ada Anggota",
                        text: "Tidak ada anggota yang dapat Anda nilai di survei ini.",
                        timer: 2000,
                        showConfirmButton: false,
                        customClass: {
                            popup: 'rounded-xl shadow-2xl',
                            title: 'text-gray-800 font-bold',
                            content: 'text-gray-600'
                        }
                    });
                    return;
            }
        }

        const finalAssessablePeople = allMembers
            .filter(member => assessablePeopleIds.has(member.id_user))
            .map(member => ({
                id: member.id_user,
                nama: member.user?.nama || `User ${member.id_user}`,
                role: member.role_di_survey,
            }));

        setPeopleData(finalAssessablePeople);

        Swal.fire({
            icon: "success",
            title: "Daftar Anggota Ditemukan",
            text: notificationMessage,
            timer: 3000,
            showConfirmButton: false,
            customClass: {
                popup: 'rounded-xl shadow-2xl',
                title: 'text-gray-800 font-bold',
                content: 'text-gray-600'
            }
        });
    }, [selectedSurveyDetails, currentUserId, currentUser]);

    const steps = ["Pilih Survei", "Pilih Anggota", "Penilaian"];

    const handleNext = async () => {
        const isValid = await trigger(currentStep === 1 ? "survey" : "person");
        if (!isValid) {
            Swal.fire({
                icon: "warning",
                title: "Data Belum Lengkap",
                text: "Mohon lengkapi semua data sebelum melanjutkan.",
                timer: 2000,
                showConfirmButton: false,
                customClass: {
                    popup: 'rounded-xl shadow-2xl',
                    title: 'text-gray-800 font-bold',
                    content: 'text-gray-600'
                }
            });
            return;
        }

        if (currentStep === 1) {
            const selectedSurveyId = getValues("survey");
            try {
                const details = await GetSurveyById(selectedSurveyId);
                setSelectedSurveyDetails(details);
                setCurrentStep(2);
                Swal.fire({
                    icon: "success",
                    title: "Langkah 1 Selesai",
                    text: "Survei berhasil dipilih! Silakan pilih anggota.",
                    timer: 1500,
                    showConfirmButton: false,
                    customClass: {
                        popup: 'rounded-xl shadow-2xl',
                        title: 'text-gray-800 font-bold',
                        content: 'text-gray-600'
                    }
                });
            } catch (error) {
                Swal.fire("Error", error.message || "Gagal mengambil detail anggota survei.", "error");
            }
        } else if (currentStep === 2) {
            setCurrentStep((prev) => prev + 1);
            Swal.fire({
                icon: "success",
                title: "Langkah 2 Selesai",
                text: "Anggota berhasil dipilih! Lanjutkan ke formulir penilaian.",
                timer: 1500,
                showConfirmButton: false,
                customClass: {
                    popup: 'rounded-xl shadow-2xl',
                    title: 'text-gray-800 font-bold',
                    content: 'text-gray-600'
                }
            });
        } else if (currentStep < steps.length) {
            setCurrentStep((prev) => prev + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep((prev) => prev - 1);
            Swal.fire({
                icon: "info",
                title: "Kembali ke Langkah Sebelumnya",
                text: `Anda kembali ke langkah ${currentStep - 1}.`,
                timer: 1000,
                showConfirmButton: false,
                customClass: {
                    popup: 'rounded-xl shadow-2xl',
                    title: 'text-gray-800 font-bold',
                    content: 'text-gray-600'
                }
            });
        }
    };

    const onSubmitAssessment = async (data) => {
        try {
            const surveyIdValue = getValues("survey");
            const payload = {
                penilaian: data.penilaian.map((item) => ({
                    dinilaiId: item.dinilaiId || 0,
                    Pemahaman_Konsep_dan_Definisi: Number(item.Pemahaman_Konsep_dan_Definisi),
                    Kedisiplinan: Number(item.Kedisiplinan),
                    Responsif_saat_dihubungi: Number(item.Responsif_saat_dihubungi),
                    Kualitas_Pekerjaan: Number(item.Kualitas_Pekerjaan),
                    Ketepatan_Waktu_Penyelesaian: Number(item.Ketepatan_Waktu_Penyelesaian),
                    Kerja_Sama_Tim: Number(item.Kerja_Sama_Tim),
                    Penguasaan_Teknologi_Informasi_Saat_Penggunaan_Aplikasi: Number(item.Penguasaan_Teknologi_Informasi_Saat_Penggunaan_Aplikasi),
                    catatan: item.catatan,
                })),
            };
            
            await AddManyAssessment(surveyIdValue, payload);

            Swal.fire({ 
                icon: "success", 
                title: "Berhasil 🎉", 
                text: "Penilaian berhasil dikirim. Terima kasih!", 
                showConfirmButton: false, 
                timer: 2000,
                customClass: {
                    popup: 'rounded-xl shadow-2xl',
                    title: 'text-gray-800 font-bold',
                    content: 'text-gray-600'
                }
            });
            AddActivity({ title: "Berhasil Submit", desc: "Berhasil submit penilaian", type: "data" });
            localStorage.removeItem(CONFIG.DRAFT_PENILAIAN);
            reset();
            setCurrentStep(1);

        } catch (error) {
            console.error("Error saat submit:", error);
            Swal.fire({ 
                icon: "error", 
                title: "Gagal Submit 😢", 
                text: error.message || "Terjadi kesalahan saat mengirim data.",
                customClass: {
                    popup: 'rounded-xl shadow-2xl',
                    title: 'text-gray-800 font-bold',
                    content: 'text-gray-600'
                }
            });
            AddActivity({ title: "Gagal Submit", desc: "Gagal submit penilaian", type: "data" });
        }
    };

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return <SelectSurvey surveys={surveys} control={control} errors={errors} onNext={handleNext} />;
            case 2:
                return <SelectPerson control={control} errors={errors} onNext={handleNext} onBack={handleBack} peopleData={peopleData} />;
            case 3:
                return <AssessmentStep selectedPeople={selectedPeople} control={control} onBack={handleBack} getValues={getValues} onSubmit={handleSubmit(onSubmitAssessment)} setValue={setValue} />;
            default:
                return null;
        }
    };

    return (
        <AppLayout title="Penilaian" page="Penilaian">
            <div className="space-y-6">
                {/* Rating Categories Section - Always visible */}
                <RatingCategories />
                
                {/* Main Assessment Form */}
                <div className="bg-white pb-6 pt-10 px-3 sm:px-6 md:px-10 rounded-lg shadow-md">
                    <Stepper activeStep={currentStep - 1} alternativeLabel>
                        {steps.map((label) => (
                            <Step key={label}><StepLabel>{label}</StepLabel></Step>
                        ))}
                    </Stepper>
                    <div className="mt-10">{renderStep()}</div>
                </div>
            </div>
        </AppLayout>
    );
};