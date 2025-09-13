// Halaman: Data Penilaian

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { SummarizeOutlined } from "@mui/icons-material";

import AppLayout from "../../layouts/admin/AdminLayout";
import Table from "../../components/table/Table";
import { MoreButton } from "../../components/buttons/MoreButton";
import { Button } from "../../components/buttons/Button";
import { FormModal } from "../../components/form/FormModal";
import { MainSelect } from "../../components/input/Input";

import { DeleteAssessment, GetAllAssessment } from "../../api/assessment/AssessmentData";
import { DateFormat } from "../../utils/DateFormat";

const AssesmentDataPage = () => {
    const [assessmentData, setAssessmentData] = useState([]);
    const [selectedSurvey, setSelectedSurvey] = useState("");
    const [detailPenilaian, setDetailPenilaian] = useState(null);

    const navigate = useNavigate();
    const { id: detailIdFromURL } = useParams();

    const fetchAssessmentList = async () => {
        try {
            const dataAssessment = await GetAllAssessment();
            setAssessmentData(dataAssessment);
        } catch (error) {
            console.error("Gagal saat memuat data: ", error.message);
        }
    };

    useEffect(() => {
        fetchAssessmentList();
    }, []);

    useEffect(() => {
        if (!detailIdFromURL || !assessmentData.length) return;

        const match = assessmentData.find(item => String(item.id) === String(detailIdFromURL));

        if (match) {
            setDetailPenilaian(match);
        }
    }, [detailIdFromURL, assessmentData]);

    const uniqueSurveyMap = new Map();
    assessmentData.forEach(item => {
        const id = item.dataPenilaian?.id_survey;
        const label = item.dataPenilaian?.survey?.nama_program;
        if (id && label && !uniqueSurveyMap.has(id)) {
            uniqueSurveyMap.set(id, { value: id, label });
        }
    });
    const surveyOptions = [{ value: "", label: "Semua Survey" }, ...Array.from(uniqueSurveyMap.values())];

    const filteredAssessment = selectedSurvey === ""
        ? assessmentData
        : assessmentData.filter(
            item => item.dataPenilaian?.id_survey === parseInt(selectedSurvey)
        );

    const columnsTable = [
        { header: 'ID', accessor: 'id' },
        { header: 'Nama Dinilai', accessor: 'nama_dinilai' },
        { header: 'Nama Program', accessor: 'nama_program' },
        { header: 'Catatan', accessor: 'catatan' },
        { header: 'Tanggal Dibuat', accessor: 'tanggal' },
        { header: 'Aksi', accessor: 'aksi' },
    ];

    const handleOpenFormDetail = (id) => {
    navigate(`/admin/data-penilaian/detail/${id}`);
};

const handleCloseFormDetail = () => {
    navigate("/admin/data-penilaian");
    setDetailPenilaian(null); // Reset detail penilaian saat modal ditutup
};

const handleDetailBtn = (item) => {
    if (!item || Object.keys(item).length === 0) {
        toast.error("Data penilaian tidak tersedia.", {
            position: "bottom-right",
            autoClose: 5000,
            closeOnClick: true,
        });
        return;
    }

    setDetailPenilaian(item);
    handleOpenFormDetail(item.id);
};

    const handleDeleteBtn = async (item) => {
        const confirm = await Swal.fire({
            title: "Yakin ingin menghapus?",
            // PERBAIKAN: Menggunakan backtick (`) untuk template literal
            text: `Data penilaian ID ${item.id} akan dihapus.`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Ya, hapus",
            cancelButtonText: "Batal"
        });

        if (!confirm.isConfirmed) return;

        try {
            await DeleteAssessment(item.id);
            await fetchAssessmentList();
            Swal.fire({
                title: 'Berhasil',
                text: 'Data berhasil dihapus.',
                icon: 'success',
                timer: 800,
                confirmButtonText: 'OK'
            });
        } catch (error) {
            console.error("Gagal menghapus data:", error.message);
            Swal.fire({
                title: 'Gagal',
                text: error.message || 'Terjadi kesalahan saat menghapus data.',
                icon: 'error',
                timer: 1000,
                confirmButtonText: 'OK'
            });
        }
    };

    const dataTable = filteredAssessment.map(item => ({
        id: item.id,
        nama_dinilai: item.dataPenilaian?.dinilai?.nama || '-',
        nama_program: item.dataPenilaian?.survey?.nama_program || '-',
        catatan: item.catatan || '-',
        tanggal: DateFormat(item.createdAt, { includeTime: true }),
        aksi: (
            <MoreButton
                items={[
                    <button
                        key="detail"
                        title="Detail Data Penilaian"
                        className="px-4 py-2 hover:bg-gray-100 w-full flex justify-start"
                        onClick={() => handleDetailBtn(item)}
                    >
                        Lihat Detail
                    </button>,
                    <button
                        key="hapus"
                        title="Hapus Data Penilaian"
                        className="px-4 py-2 hover:bg-red-300 w-full flex justify-start"
                        onClick={() => handleDeleteBtn(item)}
                    >
                        Hapus
                    </button>,
                ]}
            />
        )
    }));

    return (
        <AppLayout page="Data Penilaian" title="Data Penilaian">
            <div className="flex flex-col gap-5">
                <Table
                    optionsField={
                        <div className="max-w-[100%] sm:max-w-[75%] md:max-w-[50%] lg:max-w-[45%]">
                            <MainSelect
                                name="survey"
                                text="Filter Survey"
                                value={selectedSurvey}
                                onChange={(e) => setSelectedSurvey(e.target.value)}
                                options={surveyOptions}
                                placeholder="Pilih survey"
                                errorMsg=""
                            />
                        </div>
                    }
                    showFilter={true}
                    columns={columnsTable}
                    data={dataTable}
                    rowsPerPage={5}
                />
            </div>
            {detailIdFromURL && detailPenilaian && (
                <FormModal onClose={handleCloseFormDetail}>
                    <>
                        <div className="w-full flex flex-col gap-5">
                            <h1 className="text-xl font-bold">Detail Penilaian</h1>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-gray-500">Nama Dinilai</p>
                                    <p className="font-medium">{detailPenilaian?.dataPenilaian?.dinilai?.nama || '-'}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500">Nama Penilai</p>
                                    <p className="font-medium">{detailPenilaian?.dataPenilaian?.penilai?.nama || '-'}</p>
                                </div>
                                <div className="col-span-2">
                                    <p className="text-gray-500">Nama Survei</p>
                                    <p className="font-medium">{detailPenilaian?.dataPenilaian?.survey?.nama_program || '-'}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500">Tanggal Penilaian</p>
                                    <p className="font-medium">{DateFormat(detailPenilaian?.createdAt)}</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm py-4 border-y-2 border-gray-300">
                                {/* PERBAIKAN: Menambahkan kurung kurawal {} untuk membungkus .map */}
                                {[
                                    "Pemahaman_Konsep_dan_Definisi",
                                    "Kedisiplinan",
                                    "Responsif_saat_dihubungi",
                                    "Kualitas_Pekerjaan",
                                    "Ketepatan_Waktu_Penyelesaian",
                                    "Kerja_Sama_Tim",
                                    "Penguasaan_Teknologi_Informasi_Saat_Penggunaan_Aplikasi"
                                ].map((key, i) => (
                                    <div key={i}>
                                        <p className="text-gray-500 capitalize">{key.replaceAll('_', ' ')}</p>
                                        <p className="font-medium">
                                            {detailPenilaian?.[key] ?? detailPenilaian?.dataPenilaian?.[key] ?? '-'}
                                        </p>
                                    </div>
                                ))}
                            </div>
                            <div>
                                <p className="text-gray-500">Catatan</p>
                                <p className="font-medium whitespace-pre-wrap">{detailPenilaian?.catatan || '-'}</p>
                            </div>
                        </div>
                    </>
                </FormModal>
            )}
        </AppLayout>
    );
};

export default AssesmentDataPage;