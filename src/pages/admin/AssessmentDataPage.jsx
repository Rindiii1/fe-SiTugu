// Halaman: Data Penilaian

import { useEffect, useState } from "react";
import { MainSelect } from "../../components/input/Input";
import AppLayout from "../../layouts/admin/AdminLayout"
import { DeleteAssessment, GetAllAssessment } from "../../api/assessment/AssessmentData";
import Table from "../../components/table/Table";
import { MoreButton } from "../../components/buttons/MoreButton";
import { DateFormat } from "../../utils/DateFormat";
import Swal from "sweetalert2";
import { Button } from "../../components/buttons/Button";
import { SummarizeOutlined } from "@mui/icons-material";

const AssesmentDataPage = () => {
    const [assessmentData, setAssessmentData] = useState([]);
    const [selectedSurvey, setSelectedSurvey] = useState("");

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

    // Handler aksi
    const handleEditBtn = (item) => {
        console.log('Edit', item);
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
            Swal.fire("Berhasil", "Data berhasil dihapus", "success");
            console.log("Berhasil");
        } catch (err) {
            console.log("Gagal saat delete");
            Swal.fire("Gagal", err.message, "error");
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
        nama_dinilai: item.dataPenilaian?.dinilai?.nama || 'Tidak tersedia',
        nama_program: item.dataPenilaian?.survey?.nama_program || 'Tidak tersedia',
        catatan: item.catatan || '-',
        tanggal: DateFormat(item.createdAt, { includeTime: true }),
        aksi: (
            <MoreButton
                items={[
                    <button
                        key="edit"
                        className="px-4 py-2 hover:bg-gray-100 w-full flex justify-start"
                        onClick={() => handleEditBtn(item)}
                    >
                        Edit
                    </button>,
                    <button
                        key="hapus"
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
        <AppLayout page="Data Penilaian">
            <div className="flex flex-col gap-5">
                <div className="max-w-[100%] sm:max-w-[75%] md:max-w-[50%] lg:max-w-[35%]">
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

                <Table
                    optionsField={
                        <Button text="Tambah Penilaian" icon={<SummarizeOutlined />} />
                    }
                    showFilter={true}
                    columns={columnsTable}
                    data={dataTable}
                    rowsPerPage={5}
                />
            </div>
        </AppLayout>
    );
};


export default AssesmentDataPage;