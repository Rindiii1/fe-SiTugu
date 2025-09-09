import { Controller, useForm } from "react-hook-form";
import AppLayout from "../../layouts/admin/AdminLayout"
import { MainSelect } from "../../components/input/Input";
import { useContext, useEffect, useState } from "react";
import { GetSurveyByMe } from "../../api/survei/Survei";
import { toast } from "react-toastify";
import { GetAssessmentByMeAndSurveyId } from "../../api/assessment/AssessmentData";
import { DateFormat } from "../../utils/DateFormat";
import Table from "../../components/table/Table";
import { MoreButton } from "../../components/buttons/MoreButton";
import { useNavigate, useParams } from "react-router";
import { FormModal } from "../../components/form/FormModal";
import { AuthContext } from "../../context/AuthContext";
import { UtilityContext } from "../../context/UtilityContext";

const HasilPenilaianPage = () => {
    const { control, formState: { errors }, watch } = useForm();
    const { user: currentUser } = useContext(AuthContext);
    const selectedSurvey = watch("survey");
    const [surveys, setSurveys] = useState([]);
    const [assessmentData, setAssessmentData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [tableLoading, setTableLoading] = useState(false);
    const { isLoading: BackdropLoading, setIsLoading: setBackdropLoading } = useContext(UtilityContext);

    const [detailPenilaian, setDetailPenilaian] = useState(null);
    const navigate = useNavigate();
    const { id: detailIdFromURL } = useParams();

    const handleOpenFormDetail = (id) => navigate(`/hasil/detail/${id}`);
    const handleCloseFormDetail = () => {
        navigate("/hasil");
        setDetailPenilaian(null);
    };

    // Fetch survey saat komponen dimount
    useEffect(() => {
        const fetchSurveys = async () => {
            try {
                setLoading(true);
                const data = await GetSurveyByMe();
                setSurveys(data || []);
                if (data.length === 0) {
                    toast.info("Anda tidak berpartisipasi dalam survei apapun.", {
                        autoClose: 800,
                        closeOnClick: true,
                        draggable: true,
                        position: "bottom-right"
                    });
                }
            } catch (error) {
                toast.error("Gagal mengambil data survei.", {
                    autoClose: 800,
                    closeOnClick: true,
                    draggable: true,
                    position: "bottom-right"
                });
                console.error("Fetch surveys error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchSurveys();
    }, []);

    // Fetch penilaian ketika survey dipilih
    useEffect(() => {
        const fetchAssessment = async () => {
            if (!selectedSurvey) return;
            setTableLoading(true);
            try {
                const data = await GetAssessmentByMeAndSurveyId(selectedSurvey);
                setAssessmentData(data || []);
            } catch (error) {
                toast.error("Gagal mengambil hasil penilaian.", {
                    autoClose: 800,
                    closeOnClick: true,
                    draggable: true,
                    position: "bottom-right"
                });
                console.error("Fetch assessment error:", error);
            } finally {
                setTableLoading(false);
            }
        };

        fetchAssessment();
    }, [selectedSurvey]);

    const surveyOptions = surveys.map((survey) => ({
        value: String(survey.id),
        label: survey.nama_program,
    }));

    const columnsTable = [
        { header: 'ID', accessor: 'id' },
        { header: 'Nama Dinilai', accessor: 'nama_dinilai' },
        { header: 'Tanggal', accessor: 'tanggal' },
        { header: 'Catatan', accessor: 'catatan' },
        { header: 'Aksi', accessor: 'aksi' },
    ];

    const handleDetailBtn = (item) => {
        try {
            setBackdropLoading(true);
            if (!item) throw new Error("Data tidak tersedia");
            
            setDetailPenilaian(item);
            handleOpenFormDetail(item.id);
        } catch (error) {
            toast.error(error.message || "Terjadi kesalahan saat membuka detail");
        } finally {
            setBackdropLoading(false);
        }
    };

    useEffect(() => {
        if (!detailIdFromURL || !assessmentData.length) return;
        const match = assessmentData.find(item => String(item.id) === String(detailIdFromURL));
        if (match) setDetailPenilaian(match);
    }, [detailIdFromURL, assessmentData]);

    const dataTable = assessmentData.map(item => ({
        id: item.id,
        nama_dinilai: item.dataPenilaian?.dinilai?.nama || "-",
        tanggal: DateFormat(item.createdAt, { includeTime: true }),
        catatan: item.catatan || "-",
        aksi: (
            <MoreButton
                items={[
                    <button
                        key="detail"
                        title="Lihat Detail Hasil Penilaian"
                        className="px-4 py-2 hover:bg-gray-100 w-full flex justify-start"
                        onClick={() => handleDetailBtn(item)}
                    >
                        Lihat Detail
                    </button>,
                ]}
            />
        ),
    }));

    return (
        <AppLayout title="Hasil Penilaian" page="Hasil Penilaian">
            <div className="flex flex-col pb-6 pt-10 px-3 sm:px-6 md:px-10 gap-6 bg-white rounded-lg">
                <h2 className="text-xl font-bold">Hasil Penilaian</h2>

                {loading ? (
                    <div className="form-control flex flex-col gap-1 w-full animate-pulse">
                        <div className="shimmer w-32 h-5 rounded-md" />
                        <div className="shimmer w-full h-10 rounded-lg mt-1" />
                    </div>
                ) : surveys.length === 0 ? (
                    <p className="text-sm text-gray-500">Tidak ada survei yang tersedia untuk Anda.</p>
                ) : (
                    <Controller
                        name="survey"
                        control={control}
                        rules={{ required: "Survei harus dipilih" }}
                        render={({ field }) => (
                            <MainSelect
                                {...field}
                                text="Pilih survei"
                                options={surveyOptions}
                                errorMsg={errors.survey?.message}
                            />
                        )}
                    />
                )}

                {selectedSurvey && (
                    <>
                        {tableLoading ? (
                            <div className="flex flex-col gap-3">
                                <div className="shimmer w-full h-10 rounded-lg" />
                                {[...Array(5)].map((_, idx) => (
                                    <div key={idx} className="shimmer w-full h-10 rounded-lg" />
                                ))}
                            </div>
                        ) : (
                            <Table
                                columns={columnsTable}
                                data={dataTable}
                                showFilter={true}
                                rowsPerPage={10}
                            />
                        )}
                    </>
                )}

            </div>

            {/* ✅ Modal detail penilaian */}
            {detailIdFromURL && detailPenilaian && (
                <FormModal onClose={handleCloseFormDetail}>
                    <div className="w-full flex flex-col gap-5">
                        <h1 className="text-xl font-bold">Detail Penilaian</h1>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <p className="text-gray-500">Nama Dinilai</p>
                                <p className="font-medium">{detailPenilaian?.dataPenilaian?.dinilai?.nama || '-'}</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Nama Penilai</p>
                                <p className="font-medium">{currentUser?.name || '-'}</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Tanggal Penilaian</p>
                                <p className="font-medium">{DateFormat(detailPenilaian?.createdAt)}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm py-4 border-y-2 border-gray-300">
                            {["ketepatan_waktu", "Pemahaman_konsep_Definisi", "Responsif_Saat_Dihubungi", "Kualitas_Pekerjaan", "Ketepatan_Waktu_Penyelesaian ", "Kerja_Sama_Tim", "Penguasaan_Teknologi"].map((key, i) => (
                                <div key={i}>
                                    <p className="text-gray-500 capitalize">{key.replaceAll('_', ' ')}</p>
                                    <p className="font-medium">{detailPenilaian?.[key] ?? '-'}</p>
                                </div>
                            ))}
                        </div>

                        <div>
                            <p className="text-gray-500">Catatan</p>
                            <p className="font-medium whitespace-pre-wrap">{detailPenilaian?.catatan || '-'}</p>
                        </div>
                    </div>
                </FormModal>
            )}
        </AppLayout>
    );
};

export default HasilPenilaianPage;