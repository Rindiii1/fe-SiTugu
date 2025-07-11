// Halaman: Data Penilaian

import { useEffect, useState } from "react";
import { DescriptionInput, MainInput, MainSelect } from "../../components/input/Input";
import AppLayout from "../../layouts/admin/AdminLayout"
import { DeleteAssessment, GetAllAssessment } from "../../api/assessment/AssessmentData";
import Table from "../../components/table/Table";
import { MoreButton } from "../../components/buttons/MoreButton";
import { DateFormat } from "../../utils/DateFormat";
import Swal from "sweetalert2";
import { Button } from "../../components/buttons/Button";
import { SummarizeOutlined } from "@mui/icons-material";
import { useMatch, useNavigate, useParams } from "react-router";
import { FormModal } from "../../components/form/FormModal";
import { toast } from "react-toastify";

const AssesmentDataPage = () => {
    const [assessmentData, setAssessmentData] = useState([]);
    const [selectedSurvey, setSelectedSurvey] = useState("");

    const [detailPenilaian, setDetailPenilaian] = useState(null);

    const navigate = useNavigate();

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

    const { id: detailIdFromURL } = useParams();

    useEffect(() => {
        if (!detailIdFromURL || !assessmentData.length) return;

        const match = assessmentData.find(item => String(item.id) === String(detailIdFromURL));

        if (match) {
            setDetailPenilaian(match);
        }
    }, [detailIdFromURL, assessmentData]);


    // Tidak filter dataPenilaian === null agar tetap ditampilkan
    const validAssessment = assessmentData;

    // Ambil survey unik dari data yang punya dataPenilaian
    const uniqueSurveyMap = new Map();
    assessmentData.forEach(item => {
        const id = item.dataPenilaian?.id_survey;
        const label = item.dataPenilaian?.survey?.nama_program;
        if (id && label && !uniqueSurveyMap.has(id)) {
            uniqueSurveyMap.set(id, { value: id, label });
        }
    });
    const surveyOptions = Array.from(uniqueSurveyMap.values());

    // Filter berdasarkan survey yang dipilih
    const filteredAssessment = selectedSurvey === ""
        ? assessmentData
        : assessmentData.filter(
            item => item.dataPenilaian?.id_survey === parseInt(selectedSurvey)
        );

    // Kolom tabel
    const columnsTable = [
        { header: 'ID', accessor: 'id' },
        { header: 'Nama Dinilai', accessor: 'nama_dinilai' },
        { header: 'Nama Program', accessor: 'nama_program' },
        { header: 'Catatan', accessor: 'catatan' },
        { header: 'Tanggal Dibuat', accessor: 'tanggal' },
        { header: 'Aksi', accessor: 'aksi' },
    ];

    const handleOpenFormDetail = (id) => { // open by URL
        navigate(`detail/${id}`);
    }

    const handleCloseFormDetail = () => {
        navigate("/admin/data-penilaian");
    };

    // Handler aksi
    const handleDetailBtn = (item) => {
        if (!item || Object.keys(item).length === 0) {
            toast.error("Data penilaian tidak tersedia.", {
                position: "bottom-right",
                autoClose: 5000,
                closeOnClick: true,
            });
            return;
        }

        try {
            setDetailPenilaian(item);
            handleOpenFormDetail(item.id);
        } catch (err) {
            toast.error("Terjadi kesalahan saat membuka detail.", {
                position: "bottom-right",
                autoClose: 5000,
                closeOnClick: true,
            });
        }
    };

    const handleDeleteBtn = async (item) => {
        const confirm = await Swal.fire({
            title: "Yakin ingin menghapus?",
            text: `Data penilaian ID ${item.id} akan dihapus.`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Ya, hapus",
            cancelButtonText: "Batal"
        });

        if (!confirm.isConfirmed) return;

        try {
            await DeleteAssessment(item.id);
            Swal.fire({
                title: 'Berhasil',
                text: 'Data berhasil dihapus.',
                icon: 'success',
                timer: 800,
                confirmButtonText: 'OK'
            });

        } catch (err) {
            console.error("Gagal saat delete");
            Swal.fire({
                title: 'Gagal',
                text: err.message,
                icon: 'error',
                timer: 1000,
                confirmButtonText: 'OK'
            });
            return;
        }

        try {
            await fetchAssessmentList();
        } catch (err) {
            console.warn("Gagal refresh data, tapi delete sudah berhasil:", err.message);
        }
    };

    // Siapkan data untuk tabel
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
                        key="edit"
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
                    {detailPenilaian && (<>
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
                                {["ketepatan_waktu", "variabel2", "variabel3", "variabel4", "variabel5", "variabel6", "variabel7"].map((key, i) => (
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
                    </>
                    )}
                </FormModal>
            )}
        </AppLayout>
    );
};


export default AssesmentDataPage;