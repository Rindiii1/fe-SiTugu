import { NoteAddOutlined, PersonAddOutlined } from "@mui/icons-material";
import { Button } from "../../components/buttons/Button";
import AppLayout from "../../layouts/admin/AdminLayout";
import Table from "../../components/table/Table";
import { AddSurvey, DeleteSurvey, DownloadSurvey, GetAllSurveys, GetSurveyById, UpdateSurvey } from "../../api/survei/Survei";
import { MoreButton } from "../../components/buttons/MoreButton";
import Swal from "sweetalert2";
import { AddActivity } from "../../utils/Activity";
import { useEffect, useState } from "react";
import { FormModal } from "../../components/form/FormModal";
import { MainInput, MainInputDate } from "../../components/input/Input";
import { Controller, useForm } from "react-hook-form";
import { DateFormat, formatDateToInput } from "../../utils/DateFormat";
import { toast } from "react-toastify";
import { useLocation, useMatch, useNavigate } from "react-router";
import { GetAllUsers } from "../../api/users/Users";
import { CONFIG } from "../../config/main.config";

export const SurveiPage = () => {

  const formAdd = useForm({
    mode: "onSubmit",
  });

  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usersData, setUsersData] = useState([]);

  const location = useLocation();
  const navigate = useNavigate();

  const [anggotaSurvei, setAnggotaSurvei] = useState([]);
  const [selectedAnggota, setSelectedAnggota] = useState(null);
  const [dibawahPengawasId, setDibawahPengawasId] = useState(null);

  const [hirarkis, setHirarkis] = useState([]);
  const [dataEdit, setDataEdit] = useState([]);

  const fetchUsersData = async () => {
    try {
      const cached = localStorage.getItem(CONFIG.DATA_USER_LIST);

      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed)) {
            setUsersData(parsed);
            return;
          }
        } catch (parseError) {
          console.warn("Gagal parse cache users:", parseError);
        }
      }

      const getUsersData = await GetAllUsers();

      if (Array.isArray(getUsersData)) {
        const filteredUsers = getUsersData.filter(u => u.role === 'user');
        setUsersData(filteredUsers);
        localStorage.setItem(CONFIG.DATA_USER_LIST, JSON.stringify(filteredUsers));
      }

    } catch (error) {
      console.error("Gagal mengambil data pengguna:", error);
    }
  };

  useEffect(() => {
    fetchUsersData();
  }, [])

  const isFormTambahOpen = location.pathname.endsWith("/tambah");
  const matchEdit = useMatch("/admin/survei/ubah/:id");
  const isFormEditOpen = !!matchEdit;

  const handleOpenFormTambah = () => {
    setAnggotaSurvei([]);
    navigate("tambah");
  };

  const handleOpenFormEdit = (id) => {
    setAnggotaSurvei([]);
    console.log("navigate to ubah")
    navigate(`ubah/${id}`);
  };

  const handleCloseForm = () => {
    navigate("/admin/survei");
  };

  const formEdit = useForm({
    mode: "onSubmit",
    defaultValues: dataEdit
  });

  const columnsTable = [
    { header: 'ID', accessor: 'id' },
    { header: 'Nama Program', accessor: 'nama_program' },
    { header: 'Tanggal', accessor: 'tanggal' },
    { header: 'Deskripsi', accessor: 'deskripsi' },
    { header: 'Aksi', accessor: 'aksi' },
  ];

  const handleDownloadBtn = async (item) => {
    const toastId = toast.loading("Mengunduh data survey...", {
      position: "bottom-right",
      closeOnClick: true,
      draggable: true,
    });

    try {
      await DownloadSurvey(item.id);

      toast.update(toastId, {
        render: "Berhasil mengunduh data survey.",
        type: "success",
        isLoading: false,
        autoClose: 5000,
        position: "bottom-right",
      });

      AddActivity({
        title: "Mengunduh data survey",
        desc: `Berhasil mengunduh file survey ${item?.nama_program || ""}`,
        type: "data",
      });

    } catch (error) {
      console.error("Gagal mengunduh:", error.message);

      let parsedMessage = error.message;

      try {
        const parsed = JSON.parse(error.message);
        console.log("parsed: ", parsed)
        parsedMessage = parsed.message;
      } catch {
        console.error("Error while download: ", error);
      }


      toast.update(toastId, {
        render: (
          <p>
            Pesan kesalahan: <i>{parsedMessage}</i>
          </p>
        ),
        type: "error",
        isLoading: false,
        autoClose: 5000,
        closeOnClick: false,
        draggable: true,
        position: "bottom-right",
      });
    }
  };

  const handleEditBtn = async (item) => {
    handleOpenFormEdit(item.id);

    console.log("HandleEditBtn");

    try {
      const result = await GetSurveyById(item.id);

      const anggotaMapped = result.anggota_surveys.map(a => ({
        userId: a.id_user,
        role: a.role_di_survey,
        nama: usersData.find(u => u.id === a.id_user)?.nama || `User ${a.id_user}`,
      }));

      const hirarkisMapped = result.hirarkis.map(h => ({
        id_atasan: h.id_atasan,
        id_bawahan: h.id_bawahan,
      }));

      setDataEdit({
        id: result.id,
        nama_program: result.nama_program,
        tanggal: formatDateToInput(result.tanggal),
        deskripsi: result.deskripsi,
      });

      setAnggotaSurvei(anggotaMapped);
      setHirarkis(hirarkisMapped);
      formEdit.reset({
        nama_program: result.nama_program,
        tanggal: formatDateToInput(result.tanggal),
        deskripsi: result.deskripsi,
      });

    } catch (err) {
      handleCloseForm();
      Swal.fire({
        icon: 'error',
        title: 'Gagal mengambil data',
        text: err.message || 'Terjadi kesalahan saat memuat data survei.',
      });
    }
  };

  const editSurveyId = matchEdit?.params.id;
  useEffect(() => {
    const fetchEditData = async () => {
      if (!isFormEditOpen || !editSurveyId) return;

      try {
        const result = await GetSurveyById(editSurveyId);

        const anggotaMapped = result.anggota_surveys.map(a => ({
          userId: a.id_user,
          role: a.role_di_survey,
          nama: usersData.find(u => u.id === a.id_user)?.nama || `User ${a.id_user}`,
        }));

        const hirarkisMapped = result.hirarkis.map(h => ({
          id_atasan: h.id_atasan,
          id_bawahan: h.id_bawahan,
        }));

        setDataEdit({
          id: result.id,
          nama_program: result.nama_program,
          tanggal: formatDateToInput(result.tanggal),
          deskripsi: result.deskripsi,
        });

        setAnggotaSurvei(anggotaMapped);
        setHirarkis(hirarkisMapped);
        formEdit.reset({
          nama_program: result.nama_program,
          tanggal: formatDateToInput(result.tanggal),
          deskripsi: result.deskripsi,
        });

      } catch (err) {
        navigate("/admin/survei"); // atau handleCloseForm()
        Swal.fire({
          icon: 'error',
          title: 'Gagal mengambil data',
          text: err.message || 'Terjadi kesalahan saat memuat data survei.',
        });
      }
    };

    fetchEditData();
  }, [isFormEditOpen, editSurveyId]);


  const generateHirarki = (anggotaList) => {
    const pj = anggotaList.find(a => a.role === "Penanggung Jawab");
    const pengawas = anggotaList.filter(a => a.role === "Pengawas");
    const pencacah = anggotaList.filter(a => a.role === "Pencacah");

    const hirarki = [];

    // Semua pengawas dan pencacah di bawah Penanggung Jawab
    if (pj) {
      [...pengawas, ...pencacah].forEach(b => {
        hirarki.push({ id_atasan: pj.userId, id_bawahan: b.userId });
      });
    }

    // Pencacah hanya satu pengawas
    pencacah.forEach(pch => {
      if (pch.pengawasId) {
        hirarki.push({ id_atasan: pch.pengawasId, id_bawahan: pch.userId });
      }
    });

    return hirarki;
  };

  const sortAnggotaSurveiByHirarki = (anggotaList) => {
    const pj = anggotaList.find(a => a.role === "Penanggung Jawab");
    const pengawasList = anggotaList.filter(a => a.role === "Pengawas");
    const pencacahList = anggotaList.filter(a => a.role === "Pencacah");

    const sorted = [];

    if (pj) {
      sorted.push(pj);
    }

    pengawasList.forEach(pengawas => {
      sorted.push(pengawas);
      const pencacahDiBawah = pencacahList.filter(p => p.pengawasId === pengawas.userId);
      sorted.push(...pencacahDiBawah);
    });

    return sorted;
  };

  const handleDeleteBtn = async (item) => {
    try {
      const resultConfirm = await Swal.fire({
        title: 'Apakah Anda yakin?',
        text: `Data ${item?.nama_program || ""} akan dihapus!`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Ya, hapus!',
        cancelButtonText: 'Batal',
      });

      if (resultConfirm.isConfirmed) {
        await DeleteSurvey(item.id);

        AddActivity({
          title: 'Menghapus Survei',
          desc: `Berhasil menghapus survei ${item?.nama_program || ""}`,
          type: "survei",
        });

        await fetchSurveys();

        await Swal.fire({
          title: 'Terhapus!',
          text: `Data ${item?.nama_program || ""} berhasil dihapus.`,
          icon: 'success',
        });


      }
    } catch (error) {
      await Swal.fire({
        title: 'Gagal!',
        text: error.message || 'Terjadi kesalahan saat menghapus.',
        icon: 'error',
      });
    }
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
        text: result?.message || "Survei berhasil ditambahkan.",
      });


      handleCloseForm();
      formAdd.reset();
      setAnggotaSurvei([]);

      await fetchSurveys();

    } catch (error) {
      AddActivity({
        title: "Gagal Menambahkan Survei",
        desc: `Terjadi kesalahan saat menambahkan survei.`,
        type: "survei",
      });

      await Swal.fire({
        icon: "error",
        title: "Gagal Menambahkan Survei",
        text: error.message || "Terjadi kesalahan saat menambahkan survei.",
      });

      formAdd.reset();

    } finally {
      setLoading(false);
    }
  };


  const handleSubmitEdit = async () => {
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

    try {
      setLoading(true);

      const result = await UpdateSurvey(payload);

      AddActivity({
        title: "Mengubah Survei",
        desc: `Berhasil mengubah survei ${data?.nama_program || ""}.`,
        type: "survei",
      });

      await Swal.fire({
        icon: "success",
        title: "Berhasil!",
        text: result?.message || "Survei berhasil diubah.",
      });


      handleCloseForm();
      formEdit.reset();
      setAnggotaSurvei([]);

      await fetchSurveys();

    } catch (error) {
      AddActivity({
        title: "Gagal Mengubah Survei",
        desc: `Terjadi kesalahan saat mengubah survei.`,
        type: "survei",
      });

      await Swal.fire({
        icon: "error",
        title: "Gagal Mengubah Survei",
        text: error.message || "Terjadi kesalahan saat mengubah survei.",
      });

      formEdit.reset();

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    formEdit.reset(dataEdit);
  }, [dataEdit]);

  const dataTable = surveys.map((item) => ({
    ...item,
    tanggal: DateFormat(item.tanggal),
    aksi: (
      <MoreButton
        items={[
          <button
            key="edit"
            className="px-4 py-2 hover:bg-green-300 w-full flex justify-start items-center gap-2"
            onClick={() => handleDownloadBtn(item)}
          >
            Download
          </button>,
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
    ),
  }));

  const fetchSurveys = async () => {
    try {
      const data = await GetAllSurveys();
      setSurveys(data);
    } catch (error) {
      console.error("Gagal mengambil survei:", error.message);
      Swal.fire({
        icon: 'error',
        title: 'Gagal Memuat Data',
        text: 'Terjadi kesalahan saat mengambil data survei.',
      });
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchSurveys();
  }, []);


  return (
    <AppLayout page="Survei">
      <div className="flex flex-col gap-5">
        <Table
          columns={columnsTable}
          data={dataTable}
          rowsPerPage={5}
          optionsField={
            <Button text="Tambah Survei" onClick={handleOpenFormTambah} icon={<NoteAddOutlined />} />
          }
        />
      </div>
      {isFormEditOpen && (
        <FormModal
          onClose={handleCloseForm}
          onSubmit={formEdit.handleSubmit(handleSubmitEdit)}
        >
          <h1 className="text-xl font-bold">Edit Survei</h1>

          <Controller
            name="nama_program"
            control={formEdit.control}
            rules={{ required: "Nama survei wajib diisi" }}
            render={({ field, fieldState: { error } }) => (
              <MainInput
                {...field}
                errorMsg={error?.message}
                text="Nama Survei"
                placeholder="Masukkan nama survei"
              />
            )}
          />

          <Controller
            name="tanggal"
            control={formEdit.control}
            rules={{ required: "Tanggal wajib diisi" }}
            render={({ field, fieldState: { error } }) => (
              <MainInputDate
                {...field}
                errorMsg={error?.message}
                text="Tanggal Survei"
                placeholder="Pilih tanggal"
              />
            )}
          />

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
              <MainInput
                {...field}
                errorMsg={error?.message}
                text="Deskripsi Survei"
                placeholder="Masukkan deskripsi survei"
              />
            )}
          />

          {/* Sisa form anggota sama seperti form tambah */}
          <div className="w-full flex flex-col gap-2 border-y-2 py-4 border-gray-300">
            <h4 className="font-bold text-[0.9rem] w-fit">Edit Anggota</h4>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-1 text-gray-700">Pilih Anggota</label>
              <select
                className="border border-gray-300 rounded-md px-4 py-2 w-full focus:ring-2 focus:ring-blue-400 focus:outline-none"
                value={selectedAnggota?.id || ''}
                onChange={(e) => {
                  const user = usersData.find(u => u.id === Number(e.target.value));
                  setSelectedAnggota(user);
                }}
              >
                <option value="">- Pilih Anggota -</option>
                {usersData
                  .filter(u => u.role === 'user')
                  .sort((a, b) => a.nama.localeCompare(b.nama))
                  .map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.nama}
                    </option>
                  ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-1 text-gray-700">Pilih Peran</label>
              <select
                className="border border-gray-300 rounded-md px-4 py-2 w-full focus:ring-2 focus:ring-blue-400 focus:outline-none"
                onChange={(e) => setSelectedAnggota(prev => ({ ...prev, surveiRole: e.target.value }))}
                value={selectedAnggota?.surveiRole || ''}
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
                  value={dibawahPengawasId || ''}
                  onChange={(e) => setDibawahPengawasId(Number(e.target.value))}
                >
                  <option value="">- Pilih Pengawas -</option>
                  {anggotaSurvei
                    .filter(a => a.role === "Pengawas")
                    .map((peng) => (
                      <option key={peng.userId} value={peng.userId}>
                        {peng.nama}
                      </option>
                    ))}
                </select>
              </div>
            )}

            <div className="flex flex-row w-full">
              <div className="flex-1">
                <Button typeVariant="success" onClick={(e) => {
                  e.preventDefault();
                  if (selectedAnggota && selectedAnggota.surveiRole) {
                    setAnggotaSurvei(prev => {
                      const exist = prev.find(p => p.userId === selectedAnggota.id);
                      if (exist) {
                        toast.error("Anggota sudah terpilih. Silakan pilih anggota lain", {
                          type: "error",
                          isLoading: false,
                          autoClose: 5000,
                          closeOnClick: false,
                          draggable: true,
                          position: "bottom-right",
                        })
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

                      // Jika pencacah, simpan pengawas pembimbingnya
                      if (selectedAnggota.surveiRole === "Pencacah") {
                        if (!dibawahPengawasId) {
                          toast.error("Pencacah harus memilih satu pengawas.", { position: "bottom-right" });
                          return prev;
                        }
                        newAnggota.pengawasId = dibawahPengawasId;
                      }

                      return [...prev, newAnggota];
                    });
                    setSelectedAnggota(null);
                  }
                }} icon={<PersonAddOutlined />} text="Tambah Anggota" />
              </div>
              {anggotaSurvei.length > 0 && (
                <div>
                  <Button
                    type={"button"}
                    onClick={() => {
                      Swal.fire({
                        title: 'Apakah Anda yakin?',
                        text: "Semua anggota dalam tabel saat ini akan dihapus.",
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonText: 'Ya, reset',
                        cancelButtonText: 'Batal',
                      }).then((result) => {
                        if (result.isConfirmed) {
                          setAnggotaSurvei([]);
                          toast.info("Data tabel anggota telah direset!", {
                            type: "success",
                            isLoading: false,
                            autoClose: 3000,
                            position: "bottom-right",
                            draggable: true,
                            closeOnClick: true,
                          })
                        }
                      });
                    }}
                    text="Reset anggota"
                    typeVariant="ghost"
                  />
                </div>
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
                    {sortAnggotaSurveiByHirarki(anggotaSurvei).map((a, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="px-4 py-2 border-b">{i + 1}</td>
                        <td className="px-4 py-2 border-b">{a?.userId || "-"}</td>
                        <td className="px-4 py-2 border-b">
                          {a?.role === "Pencacah" ? `↳ ${a?.nama}` : a?.nama}
                        </td>
                        <td className="px-4 py-2 border-b">{a?.role || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <Button text="Simpan Perubahan" />
        </FormModal>
      )}

      {isFormTambahOpen && (
        <FormModal
          onClose={handleCloseForm}
          onSubmit={formAdd.handleSubmit(handleSubmitAdd)}
        >
          <h1 className="text-xl font-bold">Mulai Survei Baru, Yuk</h1>
          <Controller
            name="nama_program"
            control={formAdd.control}
            rules={{ required: "Nama survei wajib diisi" }}
            render={({ field, fieldState: { error } }) => (
              <MainInput
                {...field}
                errorMsg={error?.message}
                text="Nama Survei"
                placeholder="Masukkan nama survei"
              />
            )}
          />
          <Controller
            name="tanggal"
            control={formAdd.control}
            rules={
              { required: "Deskripsi wajib diisi" }
            }
            render={({ field, fieldState: { error } }) => (
              <MainInputDate
                {...field}
                errorMsg={error?.message}
                text="Tanggal Survei"
                placeholder="Pilih tanggal"
              />
            )}
          />
          <Controller
            name="deskripsi"
            control={formAdd.control}
            rules={{
              maxLength: {
                value: 255,
                message: 'Deskripsi maksimal 255 karakter',
              }
            }}
            render={({ field, fieldState: { error } }) => (
              <MainInput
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
              <label className="block text-sm font-medium mb-1 text-gray-700">Pilih Anggota</label>
              <select
                className="border border-gray-300 rounded-md px-4 py-2 w-full focus:ring-2 focus:ring-blue-400 focus:outline-none"
                value={selectedAnggota?.id || ''}
                onChange={(e) => {
                  const user = usersData.find(u => u.id === Number(e.target.value));
                  setSelectedAnggota(user);
                }}
              >
                <option value="">- Pilih Anggota -</option>
                {usersData
                  .filter(u => u.role === 'user')
                  .sort((a, b) => a.nama.localeCompare(b.nama))
                  .map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.nama}
                    </option>
                  ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-1 text-gray-700">Pilih Peran</label>
              <select
                className="border border-gray-300 rounded-md px-4 py-2 w-full focus:ring-2 focus:ring-blue-400 focus:outline-none"
                onChange={(e) => setSelectedAnggota(prev => ({ ...prev, surveiRole: e.target.value }))}
                value={selectedAnggota?.surveiRole || ''}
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
                  value={dibawahPengawasId || ''}
                  onChange={(e) => setDibawahPengawasId(Number(e.target.value))}
                >
                  <option value="">- Pilih Pengawas -</option>
                  {anggotaSurvei
                    .filter(a => a.role === "Pengawas")
                    .map((peng) => (
                      <option key={peng.userId} value={peng.userId}>
                        {peng.nama}
                      </option>
                    ))}
                </select>
              </div>
            )}

            <div className="flex flex-row w-full">
              <div className="flex-1">
                <Button typeVariant="success" onClick={(e) => {
                  e.preventDefault();
                  if (selectedAnggota && selectedAnggota.surveiRole) {
                    setAnggotaSurvei(prev => {
                      const exist = prev.find(p => p.userId === selectedAnggota.id);
                      if (exist) {
                        toast.error("Anggota sudah terpilih. Silakan pilih anggota lain", {
                          type: "error",
                          isLoading: false,
                          autoClose: 5000,
                          closeOnClick: false,
                          draggable: true,
                          position: "bottom-right",
                        })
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

                      // Jika pencacah, simpan pengawas pembimbingnya
                      if (selectedAnggota.surveiRole === "Pencacah") {
                        if (!dibawahPengawasId) {
                          toast.error("Pencacah harus memilih satu pengawas.", { position: "bottom-right" });
                          return prev;
                        }
                        newAnggota.pengawasId = dibawahPengawasId;
                      }

                      return [...prev, newAnggota];
                    });
                    setSelectedAnggota(null);
                  }
                }} icon={<PersonAddOutlined />} text="Tambah Anggota" />
              </div>
              {anggotaSurvei.length > 0 && (
                <div>
                  <Button
                    onClick={() => {
                      Swal.fire({
                        title: 'Apakah Anda yakin?',
                        text: "Semua anggota dalam tabel saat ini akan dihapus.",
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonText: 'Ya, reset',
                        cancelButtonText: 'Batal',
                      }).then((result) => {
                        if (result.isConfirmed) {
                          setAnggotaSurvei([]);
                          toast.info("Data tabel anggota telah direset!", {
                            type: "success",
                            isLoading: false,
                            autoClose: 3000,
                            position: "bottom-right",
                            draggable: true,
                            closeOnClick: true,
                          })
                        }
                      });
                    }}
                    text="Reset anggota"
                    typeVariant="ghost"
                  />
                </div>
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
                    {sortAnggotaSurveiByHirarki(anggotaSurvei).map((a, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="px-4 py-2 border-b">{i + 1}</td>
                        <td className="px-4 py-2 border-b">{a?.userId || "-"}</td>
                        <td className="px-4 py-2 border-b">
                          {a?.role === "Pencacah" ? `↳ ${a?.nama}` : a?.nama}
                        </td>
                        <td className="px-4 py-2 border-b">{a?.role || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          <Button text="Simpan" />
        </FormModal>
      )}
    </AppLayout>
  );
};
