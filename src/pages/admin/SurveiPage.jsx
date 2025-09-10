import { useEffect, useState } from "react";
import { useLocation, useMatch, useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { NoteAddOutlined, PersonAddOutlined, FileUploadOutlined, DownloadOutlined } from "@mui/icons-material";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";
import * as xlsx from 'xlsx';

import {
  AddSurvey,
  DeleteSurvey,
  DownloadSurvey,
  GetAllSurveys,
  GetSurveyById,
  UpdateSurvey,
  UploadSurveyExcel, // Import fungsi baru
} from "../../api/survei/Survei";
import { GetAllUsers } from "../../api/users/Users";
import { AddActivity } from "../../utils/Activity";
import { DateFormat } from "../../utils/DateFormat";
import { CONFIG } from "../../config/main.config";

import AppLayout from "../../layouts/admin/AdminLayout";
import Table from "../../components/table/Table";
import { Button } from "../../components/buttons/Button";
import { MoreButton } from "../../components/buttons/MoreButton";
import { FormModal } from "../../components/form/FormModal";
import {
  DescriptionInput,
  MainInput,
  SearchableSelect,
} from "../../components/input/Input";

// Komponen-komponen lain tidak berubah (AnggotaSurveiTable, SurveyNameInput)
const AnggotaSurveiTable = ({ anggotaSurvei, onReset }) => {
    const sortAnggotaSurveiByHirarki = (anggotaList) => {
      const pj = anggotaList.find((a) => a.role === "Penanggung Jawab");
      const pengawasList = anggotaList.filter((a) => a.role === "Pengawas");
      const pencacahList = anggotaList.filter((a) => a.role === "Pencacah");
  
      const sorted = [];
      if (pj) sorted.push(pj);
      pengawasList.forEach((pengawas) => {
        sorted.push(pengawas);
        const pencacahDiBawah = pencacahList.filter(
          (p) => p.pengawasId === pengawas.userId
        );
        sorted.push(...pencacahDiBawah);
      });
      return sorted;
    };
  
    const sortedAnggota = sortAnggotaSurveiByHirarki(anggotaSurvei);
  
    return (
      <div className="w-full flex flex-col gap-2 border-y-2 py-4 border-gray-300">
        <div className="flex justify-between items-center">
          <h4 className="font-bold text-[0.9rem] w-fit">Daftar Anggota</h4>
          {anggotaSurvei.length > 0 && (
            <Button
              type={"button"}
              onClick={onReset}
              text="Reset anggota"
              typeVariant="ghost"
            />
          )}
        </div>
        {anggotaSurvei.length > 0 && (
          <div className="overflow-x-auto">
            <table className="table-auto w-full border border-gray-300 text-sm">
              <thead className="bg-gray-100 text-left text-gray-700">
                <tr>
                  <th className="px-4 py-2 border-b">#</th>
                  <th className="px-4 py-2 border-b">ID</th>
                  <th className="px-4 py-2 border-b">Nama</th>
                  <th className="px-4 py-2 border-b">Peran</th>
                </tr>
              </thead>
              <tbody>
                {sortedAnggota.map((a, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-4 py-2 border-b">{i + 1}</td>
                    <td className="px-4 py-2 border-b">{a?.userId || "-"}</td>
                    <td className="px-4 py-2 border-b">
                      {a?.role === "Pencacah" ? `â†³ ${a?.nama}` : a?.nama}
                    </td>
                    <td className="px-4 py-2 border-b">{a?.role || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  };
  
  const SurveyNameInput = ({ control, surveys, isEdit = false }) => {
    const [isManualInput, setIsManualInput] = useState(false);
  
    useEffect(() => {
      if (isEdit) {
        setIsManualInput(true);
      }
    }, [isEdit]);
  
    const uniqueSurveyNames = [...new Set(surveys.map(survey => survey.nama_program))];
  
    return (
      <div className="flex flex-col mb-4 min-w-full">
        <label className="text-sm font-medium mb-1 text-gray-700">
          Nama Survei
        </label>
        
        {isManualInput || isEdit ? (
          <Controller
            name="nama_program"
            control={control}
            rules={{ required: "Nama survei wajib diisi" }}
            render={({ field, fieldState: { error } }) => (
              <div>
                <input
                  {...field}
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  placeholder="Masukkan nama survei"
                />
                {error && (
                  <p className="text-xs text-red-500 mt-1">{error.message}</p>
                )}
              </div>
            )}
          />
        ) : (
          <Controller
            name="nama_program"
            control={control}
            rules={{ required: "Nama survei wajib dipilih" }}
            render={({ field, fieldState: { error } }) => (
              <div className="relative">
                <select
                  {...field}
                  className="w-full border border-gray-300 rounded-md px-4 py-2 appearance-none focus:ring-2 focus:ring-blue-400 focus:outline-none pr-8"
                  onChange={(e) => {
                    if (e.target.value === "manual_input") {
                      setIsManualInput(true);
                      field.onChange("");
                    } else {
                      field.onChange(e.target.value);
                    }
                  }}
                >
                  <option value="">- Pilih Nama Survei -</option>
                  {uniqueSurveyNames.map((surveyName, index) => (
                    <option key={index} value={surveyName}>
                      {surveyName}
                    </option>
                  ))}
                  <option value="manual_input">Lainnya...</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg
                    className="fill-current h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </div>
                {error && (
                  <p className="text-xs text-red-500 mt-1">{error.message}</p>
                )}
              </div>
            )}
          />
        )}
      </div>
    );
  };

export const SurveiPage = () => {
  const formAdd = useForm({ mode: "onSubmit" });
  const formUpload = useForm({ mode: "onSubmit" }); // Form baru untuk modal upload
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usersData, setUsersData] = useState([]);

  const location = useLocation();
  const navigate = useNavigate();

  const [anggotaSurvei, setAnggotaSurvei] = useState([]);
  const [selectedAnggota, setSelectedAnggota] = useState(null);
  const [dibawahPengawasId, setDibawahPengawasId] = useState(null);
  const [dataEdit, setDataEdit] = useState(null);

  // State baru untuk modal upload
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const formEdit = useForm({
    mode: "onSubmit",
    defaultValues: dataEdit,
  });

  const isFormTambahOpen = location.pathname.endsWith("/tambah");
  const matchEdit = useMatch("/admin/survei/ubah/:id");
  const isFormEditOpen = !!matchEdit;
  const editSurveyId = matchEdit?.params.id;

  const fetchUsersAndSurveys = async () => {
    setLoading(true);
    try {
      const cachedUsers = localStorage.getItem(CONFIG.DATA_USER_LIST);
      if (cachedUsers) {
        setUsersData(JSON.parse(cachedUsers));
      } else {
        const getUsersData = await GetAllUsers();
        if (Array.isArray(getUsersData)) {
          const filteredUsers = getUsersData.filter((u) => u.role === "user");
          setUsersData(filteredUsers);
          localStorage.setItem(
            CONFIG.DATA_USER_LIST,
            JSON.stringify(filteredUsers)
          );
        }
      }
      const data = await GetAllSurveys();
      setSurveys(data);
    } catch (error) {
      console.error("Gagal memuat data:", error.message);
      Swal.fire({
        icon: "error",
        timer: 1500,
        title: "Gagal Memuat Data",
        text: "Terjadi kesalahan saat mengambil data survei atau pengguna.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOpenFormTambah = () => {
    setAnggotaSurvei([]);
    navigate("tambah");
  };

  const handleCloseForm = () => {
    navigate("/admin/survei");
    setAnggotaSurvei([]);
    formAdd.reset();
    formUpload.reset();
    setSelectedFile(null);
    setIsUploadModalOpen(false);
    if (isFormEditOpen) {
      formEdit.reset();
    }
    setDataEdit(null);
  };

  const handleDownloadTemplate = () => {
    const data = [
      { nik_anggota: '112233001', 'nama_anggota (opsional)': 'Budi Santoso', role: 'Penanggung Jawab', nik_atasan: '' },
      { nik_anggota: '112233002', 'nama_anggota (opsional)': 'Citra Lestari', role: 'Pengawas', nik_atasan: '112233001' },
      { nik_anggota: '112233003', 'nama_anggota (opsional)': 'Eka Putri', role: 'Pencacah', nik_atasan: '112233002' },
    ];
    const worksheet = xlsx.utils.json_to_sheet(data);
    const workbook = xlsx.utils.book_new();
    xlsx.utils.book_append_sheet(workbook, worksheet, 'Template Anggota Survei');
    xlsx.writeFile(workbook, 'template_survei.xlsx');
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const validTypes = ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'];
      if (!validTypes.includes(file.type)) {
        Swal.fire('Format File Salah', 'Silakan pilih file Excel (.xlsx atau .xls)', 'error');
        event.target.value = '';
        return;
      }
      setSelectedFile(file);
    }
  };

  const handleUploadSurveyExcel = async (data) => {
    if (!selectedFile) {
        return Swal.fire('File Belum Dipilih', 'Silakan pilih file Excel anggota survei.', 'warning');
    }

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('nama_program', data.nama_program);
    formData.append('tanggal_mulai', moment(data.tanggal_mulai).format('YYYY-MM-DD'));
    formData.append('tanggal_akhir', moment(data.tanggal_akhir).format('YYYY-MM-DD'));
    formData.append('deskripsi', data.deskripsi || '');

    try {
        setLoading(true);
        await UploadSurveyExcel(formData);
        
        Swal.fire({
            icon: 'success',
            title: 'Berhasil!',
            text: `Survei "${data.nama_program}" berhasil ditambahkan melalui Excel.`,
            timer: 2000,
            showConfirmButton: false,
        });

        handleCloseForm();
        fetchUsersAndSurveys();
        AddActivity({
            title: "Menambahkan Survei via Excel",
            desc: `Berhasil menambahkan survei ${data.nama_program}.`,
            type: "survei",
        });

    } catch (error) {
        console.error("UploadSurveyExcel Error: ", error);
        
        // Menangani error validasi dari backend (status 422)
        if (error.errors && Array.isArray(error.errors)) {
            const errorList = error.errors.map(e => 
                `<li class="text-left"><b>Baris ${e.baris}:</b> ${e.alasan}</li>`
            ).join('');
            
            Swal.fire({
                icon: 'error',
                title: 'Data di Excel Tidak Valid',
                html: `<p class="mb-2">${error.message}</p>
                       <ul class="list-disc pl-5 max-h-40 overflow-y-auto text-sm">${errorList}</ul>`,
            });
        } else {
            // Menangani error umum lainnya
            Swal.fire({
                icon: 'error',
                title: 'Gagal Menambahkan Survei',
                text: error.message || "Terjadi kesalahan pada server.",
            });
        }
    } finally {
        setLoading(false);
    }
  };


  // Logika lain (handleSubmitAdd, handleSubmitEdit, dll.) tidak berubah
  const fetchEditData = async (id) => {
    try {
      const result = await GetSurveyById(id);
      const anggotaMapped = result.anggota_surveys.map((a) => ({
        id: a.id,
        userId: a.id_user,
        role: a.role_di_survey,
        nama:
          usersData.find((u) => u.id === a.id_user)?.nama ||
          `User ${a.id_user}`,
      }));
      const hirarkisMapped = result.hirarkis.map((h) => ({
        id: h.id,
        id_atasan: h.id_atasan,
        id_bawahan: h.id_bawahan,
      }));
      const anggotaWithPengawas = anggotaMapped.map((anggota) => {
        if (anggota.role !== "Pencacah") return anggota;
        const pengawasRelasi = hirarkisMapped.find((h) => {
          const calonPengawas = anggotaMapped.find(
            (u) => u.userId === h.id_atasan
          );
          return (
            h.id_bawahan === anggota.userId && calonPengawas?.role === "Pengawas"
          );
        });
        return { ...anggota, pengawasId: pengawasRelasi?.id_atasan || null };
      });
      setDataEdit({
        id: result.id,
        nama_program: result.nama_program,
        tanggal_mulai: moment(result.tanggal_mulai).toDate(),
        tanggal_akhir: moment(result.tanggal_akhir).toDate(),
        deskripsi: result.deskripsi,
      });
      setAnggotaSurvei(anggotaWithPengawas);
    } catch (err) {
      handleCloseForm();
      Swal.fire({
        icon: "error",
        timer: 1500,
        title: "Gagal mengambil data",
        text: err.message || "Terjadi kesalahan saat memuat data survei.",
      });
    }
  };

  const handleEditBtn = (item) => {
    handleOpenFormEdit(item.id);
  };

  const handleOpenFormEdit = (id) => {
    setAnggotaSurvei([]);
    navigate(`ubah/${id}`);
  };

  const handleResetAnggota = () => {
    Swal.fire({
      title: "Apakah Anda yakin?",
      text: "Semua anggota dalam tabel saat ini akan dihapus.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, reset",
      cancelButtonText: "Batal",
    }).then((result) => {
      if (result.isConfirmed) {
        setAnggotaSurvei([]);
        toast.info("Data tabel anggota telah direset!", {
          type: "success",
          isLoading: false,
          autoClose: 1000,
          position: "bottom-right",
          draggable: true,
          closeOnClick: true,
        });
      }
    });
  };

  const handleTambahAnggota = (e) => {
    e.preventDefault();
    if (selectedAnggota && selectedAnggota.surveiRole) {
      setAnggotaSurvei((prev) => {
        const exist = prev.find((p) => p.userId === selectedAnggota.id);
        if (exist) {
          toast.error("Anggota sudah terpilih. Silakan pilih anggota lain", {
            type: "error",
            isLoading: false,
            autoClose: 5000,
            closeOnClick: false,
            draggable: true,
            position: "bottom-right",
          });
          return prev;
        }
        if (selectedAnggota.surveiRole === "Penanggung Jawab") {
          const alreadyHasPJ = prev.some(
            (p) => p.role === "Penanggung Jawab"
          );
          if (alreadyHasPJ) {
            toast.error(`${selectedAnggota.surveiRole} sudah dipilih.`, {
              position: "bottom-right",
            });
            return prev;
          }
        }
        const newAnggota = {
          userId: selectedAnggota.id,
          nama: selectedAnggota.nama,
          role: selectedAnggota.surveiRole,
        };
        if (selectedAnggota.surveiRole === "Pencacah") {
          if (!dibawahPengawasId) {
            toast.error("Pencacah harus memilih satu pengawas.", {
              position: "bottom-right",
            });
            return prev;
          }
          newAnggota.pengawasId = dibawahPengawasId;
        }
        return [...prev, newAnggota];
      });
      setSelectedAnggota(null);
    }
  };

  const generateHirarki = (anggotaList) => {
    const pj = anggotaList.find((a) => a.role === "Penanggung Jawab");
    const pengawas = anggotaList.filter((a) => a.role === "Pengawas");
    const pencacah = anggotaList.filter((a) => a.role === "Pencacah");
    const hirarki = [];

    if (pj) {
      pengawas.forEach((p) => {
        hirarki.push({ id_atasan: pj.userId, id_bawahan: p.userId });
      });
    }

    pencacah.forEach((pch) => {
      if (pch.pengawasId) {
        hirarki.push({ id_atasan: pch.pengawasId, id_bawahan: pch.userId });
      }
    });
    
    return hirarki;
  };

  const handleSubmitAdd = async (data) => {
    if (anggotaSurvei.length === 0) {
      toast.error("Minimal 1 anggota harus ditambahkan", {
        type: "error",
        isLoading: false,
        autoClose: 5000,
        closeOnClick: false,
        draggable: true,
        position: "bottom-right",
      });
      return;
    }
    const payload = {
      ...data,
      anggota: anggotaSurvei,
      hirarki: generateHirarki(anggotaSurvei),
    };
    const confirm = await Swal.fire({
      title: "Konfirmasi Tambah Survei",
      text: "Pastikan data anggota survei telah benar, karena tidak bisa diubah lagi setelah ini.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, lanjutkan",
      cancelButtonText: "Batal",
    });
    if (!confirm.isConfirmed) return;
    try {
      setLoading(true);
      const result = await AddSurvey(payload);
      AddActivity({
        title: "Menambahkan Survei",
        desc: `Berhasil menambahkan survei ${data?.nama_program || ""}.`,
        type: "survei",
      });
      await Swal.fire({
        icon: "success",
        title: "Berhasil!",
        timer: 800,
        text: result?.message || "Survei berhasil ditambahkan.",
      });
      handleCloseForm();
      await fetchUsersAndSurveys();
    } catch (error) {
      console.error("AddSurvey Error: ", error);
      AddActivity({
        title: "Gagal Menambahkan Survei",
        desc: `Terjadi kesalahan saat menambahkan survei.`,
        type: "survei",
      });
      await Swal.fire({
        icon: "error",
        title: "Gagal Menambahkan Survei",
        timer: 1500,
        text: error.message || "Terjadi kesalahan saat menambahkan survei.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitEdit = async (data) => {
    const payload = {
      nama_program: data.nama_program,
      tanggal_mulai: data.tanggal_mulai,
      tanggal_akhir: data.tanggal_akhir,
      deskripsi: data.deskripsi,
    };
  
    try {
      setLoading(true);
      const result = await UpdateSurvey(data.id, payload);
      AddActivity({
        title: "Mengubah Survei",
        desc: `Berhasil mengubah ${data?.nama_program || ""}.`,
        type: "survei",
      });
      await Swal.fire({
        icon: "success",
        timer: 800,
        title: "Berhasil!",
        text: result?.message || "Survei berhasil diubah.",
      });
      handleCloseForm();
      await fetchUsersAndSurveys();
    } catch (error) {
      AddActivity({
        title: "Gagal Mengubah Survei",
        desc: `Terjadi kesalahan saat mengubah survei.`,
        type: "survei",
      });
      await Swal.fire({
        icon: "error",
        timer: 1500,
        title: "Gagal Mengubah Survei",
        text: error.message || "Terjadi kesalahan saat mengubah survei.",
      });
      formEdit.reset();
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadBtn = async (item) => {
    const toastId = toast.loading("Mengunduh data survey...", {
      position: "bottom-right",
      closeOnClick: true,
      draggable: true,
    });
    try {
      const response = await DownloadSurvey(item.id);
      
      const blob = response.data;
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${item.nama_program}_data_penilaian.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      toast.update(toastId, {
        render: "Berhasil mengunduh data survey.",
        type: "success",
        isLoading: false,
        autoClose: 1000,
        position: "bottom-right",
      });
      AddActivity({
        title: "Mengunduh data survey",
        desc: `Berhasil mengunduh file survey ${item?.nama_program || ""}`,
        type: "data",
      });
    } catch (error) {
      console.error("Gagal mengunduh:", error.message);
      let errorMessage = "Terjadi kesalahan saat mengunduh file. Periksa koneksi atau coba lagi.";
      if (error.response?.data instanceof Blob) {
        const reader = new FileReader();
        reader.onload = function() {
          try {
            const parsed = JSON.parse(reader.result);
            errorMessage = parsed.message || parsed.error || errorMessage;
          } catch {
            errorMessage = reader.result || errorMessage;
          }
          toast.update(toastId, {
            render: <p>Pesan kesalahan: <i>{errorMessage}</i></p>,
            type: "error",
            isLoading: false,
            autoClose: 5000,
            closeOnClick: false,
            draggable: true,
            position: "bottom-right",
          });
        };
        reader.readAsText(error.response.data);
      } else {
        errorMessage = error.message || errorMessage;
        toast.update(toastId, {
          render: <p>Pesan kesalahan: <i>{errorMessage}</i></p>,
          type: "error",
          isLoading: false,
          autoClose: 5000,
          closeOnClick: false,
          draggable: true,
          position: "bottom-right",
        });
      }
    }
  };

  const handleDeleteBtn = async (item) => {
    try {
      const resultConfirm = await Swal.fire({
        title: "Apakah Anda yakin?",
        text: `Data ${item?.nama_program || ""} akan dihapus!`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Ya, hapus!",
        cancelButtonText: "Batal",
      });
      if (resultConfirm.isConfirmed) {
        await DeleteSurvey(item.id);
        AddActivity({
          title: "Menghapus Survei",
          desc: `Berhasil menghapus ${item?.nama_program || ""}`,
          type: "survei",
        });
        await fetchUsersAndSurveys();
        await Swal.fire({
          title: "Terhapus!",
          timer: 800,
          text: `Data ${item?.nama_program || ""} berhasil dihapus.`,
          icon: "success",
        });
      }
    } catch (error) {
      await Swal.fire({
        title: "Gagal!",
        timer: 1500,
        text: error.message || "Terjadi kesalahan saat menghapus.",
        icon: "error",
      });
    }
  };


  useEffect(() => {
    fetchUsersAndSurveys();
  }, []);

  useEffect(() => {
    if (isFormEditOpen && editSurveyId && usersData.length > 0) {
      fetchEditData(editSurveyId);
    }
  }, [isFormEditOpen, editSurveyId, usersData]);

  useEffect(() => {
    if (dataEdit) {
      formEdit.reset(dataEdit);
    }
  }, [dataEdit]);


  const columnsTable = [
    { header: "ID", accessor: "id" },
    { header: "Nama Program", accessor: "nama_program" },
    { header: "Tanggal", accessor: "tanggal" },
    { header: "Deskripsi", accessor: "deskripsi" },
    { header: "Aksi", accessor: "aksi" },
  ];

  const dataTable = surveys.map((item) => ({
    ...item,
    tanggal: `${DateFormat(item.tanggal_mulai)} - ${DateFormat(item.tanggal_akhir)}`,
    aksi: (
      <MoreButton
        items={[
          <button
            title="Download Data Penilaian"
            key="download"
            className="px-4 py-2 hover:bg-green-300 w-full flex justify-start items-start gap-2 text-left"
            onClick={() => handleDownloadBtn(item)}
          >
            Download
          </button>,
          <button
            key="edit"
            title="Edit Data Penilaian"
            className="px-4 py-2 hover:bg-gray-100 w-full flex justify-start"
            onClick={() => handleEditBtn(item)}
          >
            Edit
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
    ),
  }));

  return (
    <AppLayout page="Survei" title="Survei">
      <div className="flex flex-col gap-5">
        <Table
          columns={columnsTable}
          data={dataTable}
          rowsPerPage={5}
          optionsField={
            <div className="flex gap-2">
                <Button
                text="Tambah Survei"
                onClick={handleOpenFormTambah}
                icon={<NoteAddOutlined />}
                />
                <Button
                text="Tambah via Excel"
                onClick={() => setIsUploadModalOpen(true)}
                icon={<FileUploadOutlined />}
                typeVariant="success"
                />
            </div>
          }
        />
      </div>

        {/* Modal untuk Upload Excel */}
        {isUploadModalOpen && (
            <FormModal
                onClose={handleCloseForm}
                onSubmit={formUpload.handleSubmit(handleUploadSurveyExcel)}
            >
                <h1 className="text-xl font-bold">Tambah Survei via Excel</h1>

                <SurveyNameInput
                    control={formUpload.control}
                    surveys={surveys}
                    errors={formUpload.formState.errors}
                />

                <div className="flex flex-col mb-4 w-full">
                    <label className="text-sm font-medium mb-1 text-gray-700">Rentang Tanggal</label>
                    <Controller
                    name="tanggal_mulai"
                    control={formUpload.control}
                    rules={{ required: "Tanggal mulai wajib diisi" }}
                    render={({ field }) => (
                        <DatePicker
                        selectsRange
                        startDate={field.value}
                        endDate={formUpload.watch("tanggal_akhir")}
                        onChange={(dates) => {
                            formUpload.setValue("tanggal_mulai", dates[0]);
                            formUpload.setValue("tanggal_akhir", dates[1]);
                        }}
                        dateFormat="yyyy-MM-dd"
                        className="w-full min-w-0 border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                        placeholderText="Pilih tanggal mulai - tanggal selesai"
                        wrapperClassName="w-full"
                        />
                    )}
                    />
                    <Controller
                    name="tanggal_akhir"
                    control={formUpload.control}
                    rules={{ required: "Tanggal selesai wajib diisi" }}
                    render={() => null}
                    />
                    {(formUpload.formState.errors.tanggal_mulai || formUpload.formState.errors.tanggal_akhir) && (
                    <p className="text-xs text-red-500 mt-1">
                        {formUpload.formState.errors.tanggal_mulai?.message || formUpload.formState.errors.tanggal_akhir?.message}
                    </p>
                    )}
                </div>

                <Controller
                    name="deskripsi"
                    control={formUpload.control}
                    rules={{ maxLength: { value: 255, message: "Deskripsi maksimal 255 karakter" } }}
                    render={({ field, fieldState: { error } }) => (
                    <DescriptionInput
                        {...field}
                        errorMsg={error?.message}
                        text="Deskripsi Survei (Opsional)"
                        placeholder="Masukkan deskripsi survei"
                    />
                    )}
                />

                <div className="space-y-4 border-t pt-4 mt-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <h3 className="font-semibold text-blue-800 mb-2 text-sm">Petunjuk Format Excel:</h3>
                        <ul className="text-xs text-blue-700 list-disc list-inside space-y-1">
                            <li>Kolom yang diperlukan: <strong>nik_anggota</strong>, <strong>role</strong>, dan <strong>nik_atasan</strong>.</li>
                            <li>Kolom <strong>role</strong> diisi dengan: `Penanggung Jawab`, `Pengawas`, atau `Pencacah`.</li>
                            <li>Kolom <strong>nik_atasan</strong> diisi NIK atasan (kosongkan untuk Penanggung Jawab).</li>
                        </ul>
                        <button 
                            type="button" 
                            onClick={handleDownloadTemplate} 
                            className="text-blue-600 hover:underline text-sm font-semibold mt-2 flex items-center gap-1"
                        >
                           <DownloadOutlined sx={{ fontSize: 16 }} /> Unduh Template
                        </button>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Pilih File Anggota (Excel)</label>
                        <input 
                            type="file" 
                            accept=".xlsx,.xls" 
                            onChange={handleFileChange}
                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                        />
                         {selectedFile && ( <p className="text-xs text-green-600 mt-1">File dipilih: {selectedFile.name}</p> )}
                    </div>
                </div>

                <div className="mt-4">
                    <Button type="submit" isLoading={loading} text="Simpan Survei" />
                </div>
            </FormModal>
        )}

      {/* Modal Tambah dan Edit Manual tidak berubah */}
      {isFormEditOpen && (
        <FormModal
          onClose={handleCloseForm}
          onSubmit={formEdit.handleSubmit(handleSubmitEdit)}
        >
          <h1 className="text-xl font-bold">Edit Survei</h1>

          <SurveyNameInput
            control={formEdit.control}
            surveys={surveys}
            errors={formEdit.formState.errors}
            isEdit={true}
          />

          <div className="flex flex-col mb-4">
            <label className="text-sm font-medium mb-1 text-gray-700">Rentang Tanggal</label>
            <Controller
              name="tanggal_mulai"
              control={formEdit.control}
              rules={{ required: "Tanggal mulai wajib diisi" }}
              render={({ field }) => (
                <DatePicker
                  selectsRange
                  startDate={field.value}
                  endDate={formEdit.watch("tanggal_akhir")}
                  onChange={(dates) => {
                    formEdit.setValue("tanggal_mulai", dates[0]);
                    formEdit.setValue("tanggal_akhir", dates[1]);
                  }}
                  dateFormat="yyyy-MM-dd"
                  className="w-full min-w-0 border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  placeholderText="Pilih tanggal mulai - tanggal selesai"
                  wrapperClassName="w-full"
                />
              )}
            />
            <Controller
              name="tanggal_akhir"
              control={formEdit.control}
              rules={{ required: "Tanggal selesai wajib diisi" }}
              render={() => null}
            />
            {(formEdit.formState.errors.tanggal_mulai || formEdit.formState.errors.tanggal_akhir) && (
              <p className="text-xs text-red-500 mt-1">
                {formEdit.formState.errors.tanggal_mulai?.message || formEdit.formState.errors.tanggal_akhir?.message}
              </p>
            )}
          </div>

          <Controller
            name="deskripsi"
            control={formEdit.control}
            rules={{
              maxLength: {
                value: 255,
                message: "Deskripsi maksimal 255 karakter",
              },
            }}
            render={({ field, fieldState: { error } }) => (
              <DescriptionInput
                {...field}
                errorMsg={error?.message}
                text="Deskripsi Survei"
                placeholder="Masukkan deskripsi survei"
              />
            )}
          />
          <AnggotaSurveiTable
            anggotaSurvei={anggotaSurvei}
            onReset={handleResetAnggota}
          />
          <Button type="submit" isLoading={loading} text="Simpan Survei" />
        </FormModal>
      )}
      {isFormTambahOpen && (
        <FormModal
          onClose={handleCloseForm}
          onSubmit={formAdd.handleSubmit(handleSubmitAdd)}
        >
          <h1 className="text-xl font-bold">Mulai Survei Baru, Yuk</h1>

          <SurveyNameInput
            control={formAdd.control}
            surveys={surveys}
            errors={formAdd.formState.errors}
            isEdit={false}
          />

          <div className="flex flex-col mb-4 w-full">
            <label className="text-sm font-medium mb-1 text-gray-700">Rentang Tanggal</label>
            <Controller
              name="tanggal_mulai"
              control={formAdd.control}
              rules={{ required: "Tanggal mulai wajib diisi" }}
              render={({ field }) => (
                <DatePicker
                  selectsRange
                  startDate={field.value}
                  endDate={formAdd.watch("tanggal_akhir")}
                  onChange={(dates) => {
                    formAdd.setValue("tanggal_mulai", dates[0]);
                    formAdd.setValue("tanggal_akhir", dates[1]);
                  }}
                  dateFormat="yyyy-MM-dd"
                  className="w-full min-w-0 border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  placeholderText="Pilih tanggal mulai - tanggal selesai"
                  wrapperClassName="w-full"
                />
              )}
            />
            <Controller
              name="tanggal_akhir"
              control={formAdd.control}
              rules={{ required: "Tanggal selesai wajib diisi" }}
              render={() => null}
            />
            {(formAdd.formState.errors.tanggal_mulai || formAdd.formState.errors.tanggal_akhir) && (
              <p className="text-xs text-red-500 mt-1">
                {formAdd.formState.errors.tanggal_mulai?.message || formAdd.formState.errors.tanggal_akhir?.message}
              </p>
            )}
          </div>

          <Controller
            name="deskripsi"
            control={formAdd.control}
            rules={{
              maxLength: {
                value: 255,
                message: "Deskripsi maksimal 255 karakter",
              },
            }}
            render={({ field, fieldState: { error } }) => (
              <DescriptionInput
                {...field}
                errorMsg={error?.message}
                text="Deskripsi Survei"
                placeholder="Masukkan deskripsi survei"
              />
            )}
          />

          <div className="w-full flex flex-col gap-2 border-y-2 py-4 border-gray-300">
            <h4 className="font-bold text-[0.9rem] w-fit">Tambah Anggota</h4>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Pilih Anggota
              </label>
              <SearchableSelect
                usersData={usersData}
                selectedAnggota={selectedAnggota}
                setSelectedAnggota={setSelectedAnggota}
              >
                <option value="">- Pilih Anggota -</option>
                {usersData
                  .filter((u) => u.role === "user")
                  .sort((a, b) => a.nama.localeCompare(b.nama))
                  .map((u) => (
                    <option
                      key={u.id}
                      value={u.id}
                      title={`ID: ${u.id || "-"}`}
                    >
                      [{String(u.id).slice(-4)}] - {u.nama}
                    </option>
                  ))}
              </SearchableSelect>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Pilih Peran
              </label>
              <select
                className="border border-gray-300 rounded-md px-4 py-2 w-full focus:ring-2 focus:ring-blue-400 focus:outline-none"
                onChange={(e) =>
                  setSelectedAnggota((prev) => ({
                    ...prev,
                    surveiRole: e.target.value,
                  }))
                }
                value={selectedAnggota?.surveiRole || ""}
              >
                <option value="">- Pilih Peran di Survei -</option>
                <option value="Penanggung Jawab">Penanggung Jawab</option>
                <option value="Pengawas">Pengawas</option>
                <option value="Pencacah">Pencacah</option>
              </select>
            </div>
            {selectedAnggota?.surveiRole === "Pencacah" && (
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1 text-gray-700">
                  Pilih Pengawas Pembimbing
                </label>
                <select
                  className="border border-gray-300 rounded-md px-4 py-2 w-full focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  value={dibawahPengawasId || ""}
                  onChange={(e) => setDibawahPengawasId(Number(e.target.value))}
                >
                  <option value="">- Pilih Pengawas -</option>
                  {anggotaSurvei
                    .filter((a) => a.role === "Pengawas")
                    .map((peng) => (
                      <option key={peng.userId} value={peng.userId}>
                        {peng.nama}
                      </option>
                    ))}
                </select>
              </div>
            )}
            <div className="flex flex-row w-full">
              <Button
                typeVariant="success"
                onClick={handleTambahAnggota}
                icon={<PersonAddOutlined />}
                text="Tambah Anggota"
              />
            </div>
          </div>
          <AnggotaSurveiTable
            anggotaSurvei={anggotaSurvei}
            onReset={handleResetAnggota}
          />
          <Button type="submit" isLoading={loading} text="Simpan Survei" />
        </FormModal>
      )}
    </AppLayout>
  );
};