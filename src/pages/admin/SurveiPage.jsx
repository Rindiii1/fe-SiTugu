import { FilterListOutlined } from "@mui/icons-material";
import { Button } from "../../components/buttons/Button";
import AppLayout from "../../layouts/admin/AdminLayout";
import { DropDown } from "../../components/dropdown/DropDown";
import Table from "../../components/table/Table";

export const SurveiPage = () => {
const columnsTable = [
    { header: 'Nama', accessor: 'nama' },
    { header: 'Aksi', accessor: 'aksi' },
  ];

  const dataTable = Array.from({ length: 100 }, (_, i) => ({
    nama: `Pengguna ${i + 1}`,
    aksi: <button onClick={() => alert(`Klik Pengguna ${i + 1}`)}>Detail</button>,
  }));

  return (
    <AppLayout page="Survei">
      <div className="flex flex-row">
        <Button text="Tambah Survei" />
        <div className="flex flex-row gap-4 justify-end flex-1">
          <DropDown
            label="Filter"
            items={["Semua", "Aktif", "Nonaktif"]}
            onSelect={(val) => console.log("Terpilih:", val)}
          />
        </div>
      </div>
      <div>
         <Table columns={columnsTable} data={dataTable} rowsPerPage={5} filterKey="nama" />
      </div>
    </AppLayout>
  );
};
