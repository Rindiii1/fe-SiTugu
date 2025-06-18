import { NoteAddOutlined } from "@mui/icons-material";
import { Button } from "../../components/buttons/Button";
import AppLayout from "../../layouts/admin/AdminLayout";
import Table from "../../components/table/Table";
import { DeleteSurvey, GetAllSurveys, SurveiDummy } from "../../api/survei/Survei";
import { Status } from "../../components/indicator/Status";
import { MoreButton } from "../../components/buttons/MoreButton";
import { Link } from "react-router";
import Swal from "sweetalert2";
import { AddActivity } from "../../utils/Activity";
import { useEffect, useState } from "react";
import { FormModal } from "../../components/form/FormModal";
import { MainInput } from "../../components/input/Input";
import { Controller, useForm } from "react-hook-form";
import { DateFormat } from "../../utils/DateFormat";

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

        await Swal.fire({
          title: 'Terhapus!',
          text: `Data ${item?.nama_program || ""} berhasil dihapus.`,
          icon: 'success',
        });

        // 🔄 Trigger refresh data list, jika kamu punya
        // await fetchData(); // opsional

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
            className="px-4 py-2 hover:bg-gray-100 w-full flex justify-start"
            onClick={() => handleEditBtn(item)}
          >
            Edit
          </button>,
          <button
            key="hapus"
            className="px-4 py-2 hover:bg-gray-100 w-full flex justify-start"
            onClick={() => handleDeleteBtn(item)}
          >
            Hapus
          </button>,
        ]}
      />
    ),
  }));


  useEffect(() => {
    const fetchSurveys = async () => {
      try {
        const data = await GetAllSurveys();
        setSurveys(data);
      } catch (error) {
        console.error("Gagal mengambil survei:", error.message);
        Swal.fire({
          icon: 'error',
          title: 'Gagal Memuat Data',
          text: error.message || 'Terjadi kesalahan saat mengambil data survei.',
        });
      } finally {
        setLoading(false);
      }
    };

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
