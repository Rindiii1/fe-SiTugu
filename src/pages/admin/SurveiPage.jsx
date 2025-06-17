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

export const SurveiPage = () => {
  const columnsTable = [
    { header: 'ID', accessor: 'id' },
    { header: 'Nama Survei', accessor: 'namaSurvei' },
    { header: 'Periode', accessor: 'periode' },
    { header: 'Status', accessor: 'status' },
    { header: 'Aksi', accessor: 'aksi' },
  ];

  const handleDetailBtn = (item) => {
    console.log(item)
  }

  const handleEditBtn = (id) => {
    alert("Edits: " + id)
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
              key="lihat"
              className="px-4 py-2 hover:bg-gray-100 w-full flex justify-start"
              onClick={() => handleDetailBtn(item)}
            >
              Lihat Detail
            </button>,
            <button
              key="edit"
              className="px-4 py-2 hover:bg-gray-100 w-full flex justify-start"
              onClick={() => handleEditBtn(item.id)}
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
    </AppLayout>
  );
};
