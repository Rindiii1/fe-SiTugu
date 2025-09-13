import { Controller } from "react-hook-form";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { DescriptionInput, NumberInput } from "../../input/Input";
import { Button } from "../../buttons/Button";
import { CONFIG } from "../../../config/main.config";
import { AddActivity } from "../../../utils/Activity";

export const AssessmentMultiForm = ({
    selectedPeople = [],
    onBack,
    onSubmit,
    control,
    getValues,
    setValue,
}) => {
    const [isLoading, setIsLoading] = useState(false);
    const [localSelectedPeople, setLocalSelectedPeople] = useState(selectedPeople);

    // Efek untuk memuat data: memprioritaskan data dari props,
    // lalu mencoba memuat dari draft di localStorage jika props kosong.
    useEffect(() => {
        // Jika ada data dari props, gunakan itu.
        if (selectedPeople.length > 0) {
            setLocalSelectedPeople(selectedPeople);
            return;
        }

        // Jika tidak, coba muat dari draft.
        const draft = localStorage.getItem(CONFIG.DRAFT_PENILAIAN);
        if (draft) {
            try {
                const parsedDraft = JSON.parse(draft);
                // Ekstrak informasi orang untuk ditampilkan di UI
                const peopleFromDraft = parsedDraft
                    .filter((p) => p.id && p.nama)
                    .map(({ id, nama, role }) => ({ id, nama, role }));
                
                setLocalSelectedPeople(peopleFromDraft);
                // Set nilai form dari draft yang tersimpan
                setValue("penilaian", parsedDraft);
            } catch (e) {
                console.error("Gagal memuat draft:", e);
                // Hapus draft yang rusak agar tidak menyebabkan masalah lagi
                localStorage.removeItem(CONFIG.DRAFT_PENILAIAN);
            }
        }
    }, [selectedPeople, setValue]);

    // Efek untuk memastikan field `dinilaiId` selalu sinkron dengan daftar orang yang dipilih
    useEffect(() => {
        selectedPeople.forEach((person, index) => {
            setValue(`penilaian.${index}.dinilaiId`, person.id);
        });
    }, [selectedPeople, setValue]);

    // Efek untuk membersihkan data form jika jumlah orang yang dipilih berkurang
    useEffect(() => {
        const currentPenilaian = getValues("penilaian") || [];
        if (currentPenilaian.length > selectedPeople.length) {
            const sliced = currentPenilaian.slice(0, selectedPeople.length);
            setValue("penilaian", sliced);
        }
    }, [selectedPeople, getValues, setValue]);

    const handleSaveDraft = () => {
        const data = getValues("penilaian");

        // Gabungkan data form dengan informasi orang untuk disimpan
        const draftData = data.map((item, i) => {
            const person = localSelectedPeople[i] || {};
            return {
                ...item,
                id: person.id,
                nama: person.nama,
                role: person.role,
            };
        });

        localStorage.setItem(CONFIG.DRAFT_PENILAIAN, JSON.stringify(draftData));

        toast.success("Data penilaian berhasil disimpan sebagai draft.", {
            position: "bottom-right",
            autoClose: 2000,
        });

        AddActivity({
            title: "Menyimpan Draft Penilaian",
            desc: "Berhasil menyimpan data penilaian ke penyimpanan lokal.",
            type: "data",
        });
    };

    const handleFinalSubmit = async () => {
        setIsLoading(true);
        try {
            const data = getValues();
            const payload = { penilaian: data.penilaian };
            await onSubmit(payload);
        } catch (error) {
            console.error("Gagal mengirim penilaian:", error);
            toast.error("Terjadi kesalahan saat mengirim data.", {
                position: "bottom-right",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const fields = [
        { key: "Pemahaman_Konsep_dan_Definisi", label: "1. Pemahaman Konsep dan Definisi" },
        { key: "Kedisiplinan", label: "2. Kedisiplinan" },
        { key: "Responsif_saat_dihubungi", label: "3. Responsif saat dihubungi" },
        { key: "Kualitas_Pekerjaan", label: "4. Kualitas Pekerjaan" },
        { key: "Ketepatan_Waktu_Penyelesaian", label: "5. Ketepatan Waktu Penyelesaian" },
        { key: "Kerja_Sama_Tim", label: "6. Kerja Sama Tim" },
        { key: "Penguasaan_Teknologi_Informasi_Saat_Penggunaan_Aplikasi", label: "7. Penguasaan Teknologi Informasi Saat Penggunaan Aplikasi" },
    ];

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                handleFinalSubmit();
            }}
            className="flex flex-col gap-10"
        >
            <h2 className="text-2xl font-bold">Penilaian Anggota</h2>

            {localSelectedPeople.map((person, index) => (
                <div key={person.id} className="border rounded-lg p-5 space-y-4">
                    <h3 className="font-semibold text-lg">{`${person.nama} (${person.role})`}</h3>

                    <Controller
                        // PERBAIKAN: Gunakan backtick (`) untuk template literal
                        name={`penilaian.${index}.dinilaiId`}
                        control={control}
                        render={({ field }) => <input type="hidden" {...field} />}
                    />

                    {fields.map((f) => (
                        <Controller
                            key={`${person.id}-${f.key}`}
                            // PERBAIKAN: Gunakan backtick (`) untuk template literal
                            name={`penilaian.${index}.${f.key}`}
                            control={control}
                            rules={{
                                required: "Pertanyaan wajib diisi",
                                validate: (val) =>
                                    (val >= 0 && val <= 100) || "Nilai harus antara 0 - 100",
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <NumberInput
                                    {...field}
                                    // PERBAIKAN: Gunakan backtick (`) untuk template literal
                                    text={`${f.label} *`}
                                    placeholder="Masukkan nilai 0-100"
                                    errorMsg={error?.message}
                                />
                            )}
                        />
                    ))}

                    <Controller
                        // PERBAIKAN: Gunakan backtick (`) untuk template literal
                        name={`penilaian.${index}.catatan`}
                        control={control}
                        rules={{
                            required: "Catatan penilaian wajib diisi",
                            maxLength: {
                                value: 255,
                                message: "Catatan maksimal 255 karakter",
                            },
                        }}
                        render={({ field, fieldState: { error } }) => (
                            <DescriptionInput
                                {...field}
                                text="Catatan Penilaian *"
                                placeholder="Tambahkan catatan"
                                errorMsg={error?.message}
                            />
                        )}
                    />
                </div>
            ))}

            <div className="flex flex-row gap-3">
                <Button text="Kembali" onClick={onBack} typeVariant="ghost" />
                <div className="sm:flex-1 flex w-full flex-col-reverse items-end sm:flex-row gap-3 justify-end">
                    <Button text="Simpan Draft" onClick={handleSaveDraft} type="button" />
                    <Button
                        text="Kirim Semua"
                        isLoading={isLoading}
                        type="submit"
                        typeVariant="success"
                    />
                </div>
            </div>
        </form>
    );
};
