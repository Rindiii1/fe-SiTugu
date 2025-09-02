import { Stepper, Step, StepLabel } from "@mui/material";
import { useEffect, useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

import SelectSurvey from "../../components/form/assessment-form/SelectSurvey";
import SelectPerson from "../../components/form/assessment-form/SelectPerson";
import AssessmentStep from "../../components/form/assessment-form/AssessmentStep";
import AppLayout from "../../layouts/admin/AdminLayout";
import { CONFIG } from "../../config/main.config";
import { AddActivity } from "../../utils/Activity";
import { AddManyAssessment } from "../../api/assessment/AssessmentData";
// Impor GetSurveyById karena akan kita gunakan
import { GetSurveyByMe, GetSurveyById } from "../../api/survei/Survei";

export const PenilaianPage = () => {
    const [currentStep, setCurrentStep] = useState(() => {
        const draft = localStorage.getItem(CONFIG.DRAFT_PENILAIAN);
        return draft ? 3 : 1;
    });

    const [surveys, setSurveys] = useState([]);
    const [peopleData, setPeopleData] = useState([]);
    // State baru untuk menyimpan detail lengkap dari survei yang dipilih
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

    // Efek ini sekarang hanya bergantung pada `selectedSurveyDetails`.
    // Logika penyaringan akan berjalan SETELAH data detail survei berhasil diambil.
    useEffect(() => {
        if (selectedSurveyDetails && currentUserId) {
            const allMembers = selectedSurveyDetails.anggota_surveys || [];
            const hierarchies = selectedSurveyDetails.hirarkis || [];
            
            const isSystemAdmin = currentUser?.role === 'Admin';

            if (isSystemAdmin) {
                const assessablePeople = allMembers
                    .filter(member => member.id_user !== currentUserId)
                    .map(member => ({
                        id: member.id_user,
                        nama: member.user?.nama || `User ${member.id_user}`,
                        role: member.role_di_survey,
                    }));
                setPeopleData(assessablePeople);
                return;
            }

            const currentUserMemberInfo = allMembers.find(m => m.id_user === currentUserId);
            const currentUserRole = currentUserMemberInfo?.role_di_survey;
            let assessablePeopleIds = new Set();

            switch (currentUserRole) {
                case "Pencacah":
                    hierarchies
                        .filter(h => h.id_bawahan === currentUserId)
                        .forEach(h => assessablePeopleIds.add(h.id_atasan));
                    break;
                case "Pengawas":
                    hierarchies.forEach(h => {
                        if (h.id_atasan === currentUserId) assessablePeopleIds.add(h.id_bawahan);
                        if (h.id_bawahan === currentUserId) assessablePeopleIds.add(h.id_atasan);
                    });
                    break;
                case "Penanggung Jawab":
                    hierarchies
                        .filter(h => h.id_atasan === currentUserId)
                        .forEach(h => assessablePeopleIds.add(h.id_bawahan));
                    break;
                default:
                    setPeopleData([]);
                    break;
            }

            const finalAssessablePeople = allMembers
                .filter(member => assessablePeopleIds.has(member.id_user))
                .map(member => ({
                    id: member.id_user,
                    nama: member.user?.nama || `User ${member.id_user}`,
                    role: member.role_di_survey,
                }));

            setPeopleData(finalAssessablePeople);
        }
    }, [selectedSurveyDetails, currentUserId, currentUser]);

    const steps = ["Pilih Survei", "Pilih Anggota", "Penilaian"];

    // Logika `handleNext` diubah untuk mengambil detail survei
    const handleNext = async () => {
        const isValid = await trigger(currentStep === 1 ? "survey" : "person");
        if (!isValid) return;

        if (currentStep === 1) {
            const selectedSurveyId = getValues("survey");
            try {
                // Panggil GetSurveyById untuk mengambil data lengkap
                const details = await GetSurveyById(selectedSurveyId);
                setSelectedSurveyDetails(details); // Simpan detailnya di state
                setCurrentStep(2); // Lanjutkan ke langkah berikutnya
            } catch (error) {
                // Variabel 'error' sekarang digunakan untuk menampilkan pesan yang lebih detail
                Swal.fire("Error", error.message || "Gagal mengambil detail anggota survei.", "error");
            }
        } else if (currentStep < steps.length) {
            setCurrentStep((prev) => prev + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) setCurrentStep((prev) => prev - 1);
    };

    const onSubmitAssessment = async (data) => {
        try {
            const surveyIdValue = getValues("survey");
            const payload = {
                penilaian: data.penilaian.map((item) => ({
                    dinilaiId: item.dinilaiId || 0,
                    ketepatan_waktu: Number(item.variabel1),
                    variabel2: Number(item.variabel2),
                    variabel3: Number(item.variabel3),
                    variabel4: Number(item.variabel4),
                    variabel5: Number(item.variabel5),
                    variabel6: Number(item.variabel6),
                    variabel7: Number(item.variabel7),
                    catatan: item.catatan,
                })),
            };
            
            await AddManyAssessment(surveyIdValue, payload);

            Swal.fire({ icon: "success", title: "Berhasil", text: "Penilaian berhasil dikirim.", timer: 800, showConfirmButton: false });
            AddActivity({ title: "Berhasil Submit", desc: "Berhasil submit penilaian", type: "data" });
            localStorage.removeItem(CONFIG.DRAFT_PENILAIAN);
            reset();
            setCurrentStep(1);

        } catch (error) {
            console.error("Error saat submit:", error);
            Swal.fire({ icon: "error", title: "Gagal Submit", timer: 1500, text: error.message || "Terjadi kesalahan saat mengirim data." });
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
    }, []);

    useEffect(() => {
        const draft = localStorage.getItem(CONFIG.DRAFT_PENILAIAN);
        if (draft) {
            toast.info("Mengambil data dari draft sebelumnya.", { position: "bottom-right", autoClose: 1000 });
        }
    }, []);

    return (
        <AppLayout title="Penilaian" page="Penilaian">
            <div className="bg-white pb-6 pt-10 px-3 sm:px-6 md:px-10 rounded-lg">
                <Stepper activeStep={currentStep - 1} alternativeLabel>
                    {steps.map((label) => (
                        <Step key={label}><StepLabel>{label}</StepLabel></Step>
                    ))}
                </Stepper>
                <div className="mt-10">{renderStep()}</div>
            </div>
        </AppLayout>
    );
};

