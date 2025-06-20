import { NoteAddOutlined } from "@mui/icons-material";
import { Button } from "../../components/buttons/Button";
import AppLayout from "../../layouts/admin/AdminLayout";
import Table from "../../components/table/Table";
import { DeleteSurvey, DownloadSurvey, GetAllSurveys } from "../../api/survei/Survei";
import { MoreButton } from "../../components/buttons/MoreButton";
import Swal from "sweetalert2";
import { AddActivity } from "../../utils/Activity";
import { useEffect, useState } from "react";
import { FormModal } from "../../components/form/FormModal";
import { MainInput } from "../../components/input/Input";
import { Controller, useForm } from "react-hook-form";
import { DateFormat } from "../../utils/DateFormat";
import { toast } from "react-toastify";

export const SurveiPage = () => {

  const formAdd = useForm({
    mode: "onSubmit",
  });

  const [showEditForm, setShowEditForm] = useState(false);
  const [dataEdit, setDataEdit] = useState([]);
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);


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

  const handleEditBtn = (item) => {
    setShowEditForm(true);
    setDataEdit(item)
  }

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

  const handleSubmitEdit = () => {
    alert("Handle Submit Edit");
    formEdit.reset();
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
            <Button text="Tambah Survei" icon={<NoteAddOutlined />} />
          }
        />
      </div>
      {showEditForm && (
        <FormModal onClose={() => setShowEditForm(false)} onSubmit={formEdit.handleSubmit(handleSubmitEdit)}>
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
          <Button />
        </FormModal>
      )}
    </AppLayout>
  );
};
