import { Controller } from "react-hook-form";
import { useEffect, useState } from "react";
import { DescriptionInput, NumberInput } from "../../input/Input";
import { Button } from "../../buttons/Button";
import { CONFIG } from "../../../config/main.config";
import { toast } from "react-toastify";
import { AddActivity } from "../../../utils/Activity";



export const AssessmentMultiForm = ({
    selectedPeople = [],
    onBack,
    onSubmit,
    control,
    getValues,
    setValue,
}) => {

    const [loading, setIsLoading] = useState(false);

    const [localSelectedPeople, setLocalSelectedPeople] = useState(selectedPeople);

    useEffect(() => {
        if (selectedPeople.length > 0) {
            setLocalSelectedPeople(selectedPeople);
            return;
        }

        const draft = localStorage.getItem(CONFIG.DRAFT_PENILAIAN);
        if (draft) {
            try {
                const parsed = JSON.parse(draft);
                const uniquePeople = parsed
                    .filter((p) => p.id && p.nama)
                    .map(({ id, nama, role }) => ({ id, nama, role }));
                setLocalSelectedPeople(uniquePeople);
            } catch (e) {
                console.error("Gagal membaca orang dari draft:", e);
            }
        }
    }, [selectedPeople]);

    useEffect(() => {
        const draft = localStorage.getItem(CONFIG.DRAFT_PENILAIAN);
        if (draft) {
            try {
                const parsed = JSON.parse(draft);
                setValue("penilaian", parsed);

            } catch (e) {
                console.error("Failed to parse draft:", e);
            }
        }
    }, [setValue]);

    const handleSaveDraft = () => {
        const data = getValues("penilaian");

        const withPeople = data.map((item, i) => {
            const person = localSelectedPeople[i] || {};
            return {
                ...item,
                id: person.id,
                nama: person.nama,
                role: person.role,
            };
        });


        localStorage.setItem(CONFIG.DRAFT_PENILAIAN, JSON.stringify(withPeople));

        toast.info("Data penilaian telah disimpan ke draft (penyimpanan lokal).", {
            type: "success",
            isLoading: false,
            autoClose: 2000,
            position: "bottom-right",
            draggable: true,
            closeOnClick: true,
        })

        AddActivity({
            title: "Menyimpan Penilaian",
            desc: `Berhasil menyimpan data penilaian ke draft (penyimpanan lokal)`,
            type: "data",
        });
    };

    useEffect(() => {
        selectedPeople.forEach((person, index) => {
            setValue(`penilaian.${index}.dinilaiId`, person.id);
        });
    }, [selectedPeople, setValue]);

    useEffect(() => {
        const currentPenilaian = getValues("penilaian") || [];
        const sliced = currentPenilaian.slice(0, selectedPeople.length);
        setValue("penilaian", sliced);
    }, [selectedPeople, getValues, setValue]);


    const handleFinalSubmit = async () => {
        setIsLoading(true);

        try {
            const data = getValues();
            const payload = {
                penilaian: data.penilaian.map((item) => ({
                    dinilaiId: item.dinilaiId,
                    ketepatan_waktu: Number(item.variabel1),
                    variabel2: Number(item.variabel2),
                    variabel3: Number(item.variabel3),
                    variabel4: Number(item.variabel4),
                    variabel5: Number(item.variabel5),
                    variabel6: Number(item.variabel6),
                    variabel7: Number(item.variabel7),
                    catatan: item.catatan,
                })),
            };

            await onSubmit(payload);
        } catch (error) {
            console.error("Gagal submit:", error);
            toast.error("Terjadi kesalahan saat mengirim data.", { position: "bottom-right" });
        } finally {
            setIsLoading(false);
        }
    };

    const pertanyaanPenilaian = [
        "Apakah petugas hadir tepat waktu sesuai jadwal tugas?",
        "Apakah petugas menyelesaikan pekerjaan sesuai target waktu?",
        "Apakah jumlah unit yang diselesaikan sesuai dengan target harian?",
        "Apakah data yang dikumpulkan lengkap dan masuk akal?",
        "Apakah petugas mengikuti SOP dan tidak melakukan pelanggaran?",
        "Apakah petugas aktif berkomunikasi dan bekerjasama dalam tim?",
        "Apakah petugas memahami instrumen dan mampu menangani kasus sulit?",
        "Apakah petugas menunjukkan tanggung jawab dan semangat kerja?",
    ];



    return (
        <form onSubmit={(e) => { e.preventDefault(); handleFinalSubmit(); }} className="flex flex-col gap-10">
            <h2 className="text-2xl font-bold">Penilaian Anggota</h2>

            {localSelectedPeople.map((person, index) => (
                <div key={person.id} className="border rounded-lg p-5 space-y-4">
                    <h3 className="font-semibold text-lg">{person.nama} ({person.role})</h3>

                    <Controller
                        name={`penilaian.${index}.dinilaiId`}
                        control={control}
                        render={({ field }) => <input type="hidden" {...field} />}
                    />

                    {Array.from({ length: 7 }).map((_, i) => (
                        <Controller
                            key={`penilaian.${index}.variabel${i + 1}`}
                            name={`penilaian.${index}.variabel${i + 1}`}
                            control={control}
                            rules={{
                                required: `Pertanyaan wajib diisi`,
                                validate: (val) =>
                                    val >= 0 && val <= 100 || "Nilai harus antara 0 - 100",
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <NumberInput
                                    {...field}
                                    text={`${pertanyaanPenilaian[i]} *`}
                                    placeholder="Masukkan nilai 0-100"
                                    errorMsg={error?.message}
                                />
                            )}
                        />
                    ))}

                    <Controller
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
                <div className="">
                    <Button text="Kembali" onClick={onBack} typeVariant="ghost" />
                </div>
                <div className="sm:flex-1 flex w-full flex-col-reverse items-end sm:flex-row gap-3 justify-end">
                    <Button text="Simpan Draft" onClick={handleSaveDraft} type="button" />
                    <Button text="Kirim Semua" isLoading={loading} type="submit" typeVariant="success" />
                </div>
            </div>
        </form>
    );
};