import { NoteAddOutlined } from "@mui/icons-material";
import { Button } from "../../components/buttons/Button";
import AppLayout from "../../layouts/admin/AdminLayout";
import Table from "../../components/table/Table";
import { SurveiDummy } from "../../api/survei/Survei";
import { Status } from "../../components/indicator/Status";
import { MoreButton } from "../../components/buttons/MoreButton";
import { Link } from "react-router";
import Swal from "sweetalert2";
import { AddActivity } from "../../utils/Activity";
import { useEffect, useState } from "react";
import { FormModal } from "../../components/form/FormModal";
import { MainInput } from "../../components/input/Input";
import { Controller, useForm } from "react-hook-form";

export const SurveiPage = () => {

  const formAdd = useForm({
    mode: "onSubmit",
  });

  const [showEditForm, setShowEditForm] = useState(false);
  const [dataEdit, setDataEdit] = useState([]);

  const formEdit = useForm({
    mode: "onSubmit",
    defaultValues: dataEdit
  });

  const columnsTable = [
    { header: 'ID', accessor: 'id' },
    { header: 'Nama Survei', accessor: 'namaSurvei' },
    { header: 'Periode', accessor: 'periode' },
    { header: 'Status', accessor: 'status' },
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
        text: `Data ${item?.namaSurvei || ""} akan dihapus!`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Ya, hapus!',
        cancelButtonText: 'Batal',
      });

      if (resultConfirm.isConfirmed) {
        await Swal.fire({
          title: 'Terhapus!',
          text: `Data ${item?.namaSurvei || ""} berhasil dihapus.`,
          icon: 'success',
        });

        AddActivity({
          title: 'Menghapus Survei ',
          desc: `Berhasil menghapus survei ${item?.namaSurvei || ""}`,
          type: "survei",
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

  const dataTable = SurveiDummy.map((item) => {
    const statusMapping = {
      selesai: <Status text="Selesai" type="success" />,
      aktif: <Status text="Aktif" type="info" />,
      proses: <Status text="Proses" type="warning" />,
      'tidak aktif': <Status text="Tidak Aktif" type="cool" />,
    };

    return {
      ...item,
      status: statusMapping[item.status.toLowerCase()] || item.status,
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
    };
  });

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
            name="namaSurvei"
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
