import { FilterListOutlined } from "@mui/icons-material";
import { Button } from "../../components/buttons/Button";
import AppLayout from "../../layouts/admin/AdminLayout";
import Table from "../../components/table/Table";

export const SurveiPage = () => {
  const columnsTable = [
    { header: 'Nama', accessor: 'nama' },
    { header: 'Nama', accessor: 'nama' },
    { header: 'Nama', accessor: 'nama' },
    { header: 'Aksi', accessor: 'aksi' },
  ];

  const dataTable = Array.from({ length: 100 }, (_, i) => ({
    nama: `Pengguna ${i + 1}`,
    aksi: <button onClick={() => alert(`Klik Pengguna ${i + 1}`)}>Detail</button>,
  }));

  return (
    <AppLayout page="Survei">
      <div className="flex flex-col gap-5">
        <div className="flex flex-row">
          <Button text="Tambah Survei" />
        </div>
        <div>
          <Table columns={columnsTable} data={dataTable} rowsPerPage={5} />
        </div>
      </div>
    </AppLayout>
  );
};
