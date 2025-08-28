import { Stepper, Step, StepLabel } from "@mui/material";
import SelectSurvey from "../../components/form/assessment-form/SelectSurvey";
import SelectPerson from "../../components/form/assessment-form/SelectPerson";
import AssessmentStep from "../../components/form/assessment-form/AssessmentStep";
import AppLayout from "../../layouts/admin/AdminLayout"
import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { CONFIG } from "../../config/main.config";
import Swal from "sweetalert2";
import { AddActivity } from "../../utils/Activity";
import { AddManyAssessment } from "../../api/assessment/AssessmentData";
import { GetSurveyByMe } from "../../api/survei/Survei";
import { toast } from "react-toastify";

export const PenilaianPage = () => {
    const [currentStep, setCurrentStep] = useState(() => {
        const draft = localStorage.getItem(CONFIG.DRAFT_PENILAIAN);
        return draft ? 3 : 1;
    });

    useEffect(() => {
        const draft = localStorage.getItem(CONFIG.DRAFT_PENILAIAN);
        if (draft) {
            toast.info("Mengambil data dari draft sebelumnya.", {
                position: "bottom-right",
                autoClose: 1000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });
        }
    }, []);

    const [surveys, setSurveys] = useState([]);
    const [peopleData, setPeopleData] = useState([]);

    const currentUser = JSON.parse(localStorage.getItem(CONFIG.DATA_USER));
    const currentUserId = currentUser?.id || 0;

    const {
        control,
        handleSubmit,
        trigger,
        getValues,
        setValue,
        reset,
        formState: { errors },
    } = useForm();
    const selectedIds = getValues("person") || [];
    const selectedPeople = peopleData.filter((p) => selectedIds.includes(p.id));

    // --- PERBAIKAN Logika Pembacaan Hierarki ---
    // File: PenilaianPage.jsx

useEffect(() => {
    const selectedSurveyId = getValues("survey");
    if (!selectedSurveyId) {
        setPeopleData([]);
        return;
    }

    const selectedSurvey = surveys.find((s) => String(s.id) === String(selectedSurveyId));

    if (selectedSurvey && currentUserId) {
        const allMembers = selectedSurvey.anggota_surveys || [];
        const hierarchies = selectedSurvey.hirarkis || [];

        const currentUserMemberInfo = allMembers.find(m => m.id_user === currentUserId);
        const currentUserRole = currentUserMemberInfo?.role_di_survey;

        let assessablePeopleIds = new Set();

        switch (currentUserRole) {
            case "Pencacah": { // <-- Tambahkan kurung kurawal pembuka
                const atasanRelations = hierarchies.filter(h => h.id_bawahan === currentUserId);
                
                atasanRelations.forEach(h => {
                    const atasan = allMembers.find(m => m.id_user === h.id_atasan);
                    if (atasan && atasan.role_di_survey === "Pengawas") {
                        assessablePeopleIds.add(h.id_atasan);
                    }
                });
                break;
            } // <-- Tambahkan kurung kurawal penutup

            case "Pengawas": { 
                hierarchies.forEach(h => {
                    if (h.id_atasan === currentUserId) {
                        assessablePeopleIds.add(h.id_bawahan);
                    }
                    if (h.id_bawahan === currentUserId) {
                        assessablePeopleIds.add(h.id_atasan);
                    }
                });
                break;
            } 
            case "Penanggung Jawab": { // <-- Tambahkan kurung kurawal
                hierarchies.forEach(h => {
                    if (h.id_atasan === currentUserId) {
                        assessablePeopleIds.add(h.id_bawahan);
                    }
                });
                break;
            } // <-- Tambahkan kurung kurawal
            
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
}, [getValues("survey"), surveys, currentUserId]);
    const steps = ["Pilih Survei", "Pilih Anggota", "Penilaian"];

    const handleNext = async () => {
        const stepFields = {
            1: ["survey"],
            2: ["person"],
            3: [],
        };

        const valid = await trigger(stepFields[currentStep]);
        if (valid && currentStep < steps.length) {
            setCurrentStep((prev) => prev + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) setCurrentStep((prev) => prev + 1);
    };

    const onSubmitAssessment = async (data) => {
        try {
            const selectedSurveyId = getValues("survey");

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
            
            await AddManyAssessment(selectedSurveyId, payload);


            Swal.fire({
                icon: "success",
                title: "Berhasil",
                text: "Penilaian berhasil dikirim.",
                timer: 800,
                showConfirmButton: false,
            });

            AddActivity({
                title: "Berhasil Submit",
                desc: `Berhasil submit penilaian`,
                type: "data",
            });

            localStorage.removeItem(CONFIG.DRAFT_PENILAIAN);
            reset();
            setCurrentStep(1);

        } catch (error) {
            console.error("Error saat submit:", error);

            Swal.fire({
                icon: "error",
                title: "Gagal Submit",
                timer: 1500,
                text: error.message || "Terjadi kesalahan saat mengirim data. Coba lagi nanti.",
            });

            AddActivity({
                title: "Gagal Submit",
                desc: `Gagal submit penilaian`,
                type: "data",
            });
        }
    };


    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return (
                    <SelectSurvey
                        surveys={surveys}
                        control={control}
                        errors={errors}
                        onNext={handleNext}
                    />
                );
            case 2:
                return (
                    <SelectPerson
                        control={control}
                        errors={errors}
                        onNext={handleNext}
                        onBack={handleBack}
                        peopleData={peopleData}
                    />
                );
            case 3:
                return (
                    <AssessmentStep
                        selectedPeople={selectedPeople}
                        control={control}
                        onBack={handleBack}
                        getValues={getValues}
                        onSubmit={handleSubmit(onSubmitAssessment)}
                        setValue={setValue}
                    />
                );
            default:
                return null;
        }
    };

    useEffect(() => {
        const fetchSurveyByMe = async () => {
            try {
                const data = await GetSurveyByMe();
                setSurveys(data || []);
            } catch (error) {
                console.error("Error while fetch: ", error.message);
            }
        };
        fetchSurveyByMe();
    }, []);


    return (
        <AppLayout title="Penilaian" page="Penilaian">
            <div className="bg-white pb-6 pt-10 px-3 sm:px-6 md:px-10 rounded-lg">
                <Stepper activeStep={currentStep - 1} alternativeLabel>
                    {steps.map((label) => (
                        <Step key={label}>
                            <StepLabel>{label}</StepLabel>
                        </Step>
                    ))}
                </Stepper>
                <div className="mt-10">{renderStep()}</div>
            </div>
        </AppLayout>
    );
};