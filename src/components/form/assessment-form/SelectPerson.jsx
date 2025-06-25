import { Controller } from "react-hook-form";
import { Button } from "../../buttons/Button";
import { MainInput } from "../../input/Input";
import { PersonCheckbox } from "../../checkbox/PersonCheckBox";
import { CONFIG } from "../../../config/main.config";
import Swal from "sweetalert2";
import { useRef, useEffect } from "react";
import { toast } from "react-toastify";


// const peopleData = [
//   { id: 1, nama: "Rizky Hidayat", role: "Penanggung Jawab" },
//   { id: 2, nama: "Dewi Lestari", role: "Pengawas" },
//   { id: 3, nama: "Andi Saputra", role: "Pencacah" },
//   { id: 4, nama: "Budi Santoso", role: "Pencacah" },
//   { id: 5, nama: "Nina Putri", role: "Pengawas" },
//   { id: 6, nama: "Fajar Pratama", role: "Pencacah" },
//   { id: 7, nama: "Siti Rahma", role: "Pencacah" },
//   { id: 8, nama: "Galih Nugraha", role: "Pencacah" },
//   { id: 9, nama: "Mega Ayu", role: "Pencacah" },
//   { id: 10, nama: "Dian Kartika", role: "Pencacah" },
// ];


const SelectPerson = ({ control, errors, onNext, onBack, peopleData = [] }) => {
  const fieldRef = useRef();

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-bold">Pilih Anggota yang Ingin Dinilai</h2>
      <Controller
        name="person" // nama form field
        control={control}
        rules={{
          validate: (val) =>
            val && val.length > 0 || "Pilih minimal satu orang",
        }}
        render={({ field }) => {
          fieldRef.current = field;
          return (

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {peopleData.map((person) => (
                <PersonCheckbox
                  key={person.id}
                  id={person.id}
                  name={person.nama}
                  role={person.role}
                  checked={field.value?.includes(person.id)}
                  onChange={(e) => {
                    const selected = field.value || [];
                    const newValue = e.target.checked
                      ? [...selected, person.id]
                      : selected.filter((id) => id !== person.id);
                    field.onChange(newValue);
                  }}
                />
              ))}
              <small className="text-red-500 text-[0.8rem] ml-1">
                {errors.person?.message}
              </small>
            </div>
          )
        }}
      />
      <div className="flex flex-row w-full justify-end gap-3">
        <Button text="Kembali" onClick={onBack} typeVariant="ghost" />
        <Button
          text="Lanjut"
          typeVariant="primary"
          onClick={async () => {
            const currentSelected = fieldRef.current?.value || []; // ambil dari ref
            const draftRaw = localStorage.getItem(CONFIG.DRAFT_PENILAIAN);

            if (!draftRaw) {
              onNext(); // tidak ada draft, lanjut
              return;
            }

            try {
              const draft = JSON.parse(draftRaw);
              const draftIds = draft.map((item) => item.dinilaiId).sort();
              const selectedIds = [...currentSelected].sort();

              const isSame =
                draftIds.length === selectedIds.length &&
                draftIds.every((id, i) => id === selectedIds[i]);

              if (!isSame) {
                localStorage.removeItem(CONFIG.DRAFT_PENILAIAN);

                toast.info("Draft penilaian sebelumnya telah dihapus (penyimpanan lokal).", {
                  position: "bottom-right",
                  autoClose: 2000,
                  hideProgressBar: false,
                  closeOnClick: true,
                  pauseOnHover: true,
                  draggable: true,
                  progress: undefined,
                });
              }
              
              onNext();
            } catch (e) {
              console.error("Gagal membaca draft:", e);
              onNext();
            }
          }}
        />
      </div>
    </div>
  );
};

export default SelectPerson;