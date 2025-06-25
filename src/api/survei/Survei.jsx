import { CONFIG } from "../../config/main.config";
import { fetchWithAuth } from "../../pages/auth/fetchWithAuth";

export const GetAllSurveys = async () => {
    try {
        const token = localStorage.getItem(CONFIG.TOKEN_KEY);

        const response = await fetchWithAuth(`${CONFIG.BASE_URL}/survey`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || result.error || 'Gagal mengambil data survei');
        }

        return result;
    } catch (error) {
        throw new Error(error.message || "Internal server error");
    }
};

export const GetSurveyById = async (id) => {
    try {
        const token = localStorage.getItem(CONFIG.TOKEN_KEY);

        const response = await fetchWithAuth(`${CONFIG.BASE_URL}/survey/${id}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || result.error || 'Gagal mengambil detail survei');
        }

        return result;
    } catch (error) {
        throw new Error(error.message || "Internal server error");
    }
};


export const DeleteSurvey = async (id) => {
    try {
        const token = localStorage.getItem(CONFIG.TOKEN_KEY);

        const response = await fetchWithAuth(`${CONFIG.BASE_URL}/survey/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        // Handle jika response kosong atau status 204 (No Content)
        let result = null;
        const isJson = response.headers.get("content-type")?.includes("application/json");

        if (isJson) {
            result = await response.json();
        }

        if (!response.ok) {
            throw new Error(result?.message || result?.error || 'Gagal menghapus survei');
        }

        return result || { message: "Survei berhasil dihapus." };

    } catch (error) {
        throw new Error(error.message || "Internal server error");
    }
};


export const AddSurvey = async (data) => {
    try {
        const token = localStorage.getItem(CONFIG.TOKEN_KEY);

        const response = await fetchWithAuth(`${CONFIG.BASE_URL}/survey`, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const isJson = response.headers.get("content-type")?.includes("application/json");
        let result = null;

        if (isJson) {
            result = await response.json();
        }

        if (!response.ok) {
            throw new Error(result?.message || result?.error || "Gagal menambahkan survei");
        }

        return result || { message: "Survei berhasil ditambahkan." };

    } catch (error) {
        throw new Error(error.message || "Internal server error");
    }
};


export const UpdateSurvey = async (id, data) => {
    try {
        const token = localStorage.getItem(CONFIG.TOKEN_KEY);

        const response = await fetchWithAuth(`${CONFIG.BASE_URL}/survey/${id}`, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const isJson = response.headers.get("content-type")?.includes("application/json");
        let result = null;

        if (isJson) {
            result = await response.json();
        }

        if (!response.ok) {
            throw new Error(result?.message || result?.error || "Gagal memperbarui survei");
        }

        return result || { message: "Survei berhasil diperbarui." };

    } catch (error) {
        throw new Error(error.message || "Internal server error");
    }
};

export const GetSurveyByMe = async () => {
    try {
        const token = localStorage.getItem(CONFIG.TOKEN_KEY);

        const response = await fetchWithAuth(`${CONFIG.BASE_URL}/survey/my-survey`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || result.error || "Gagal mengambil survei milik saya");
        }

        return result;
    } catch (error) {
        throw new Error(error.message || "Internal server error");
    }
};


export const DownloadSurvey = async (id) => {
    try {
        const response = await fetchWithAuth(`${CONFIG.BASE_URL}/survey/export/${id}`, {
            method: "GET",
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`${errorText}`);
        }

        const blob = await response.blob();

        // Ambil nama file dari header jika tersedia
        const contentDisposition = response.headers.get("content-disposition");
        let filename = "exported-survey.xlsx";
        if (contentDisposition) {
            const match = contentDisposition.match(/filename="?(.+)"?/);
            if (match && match[1]) {
                filename = match[1];
            }
        }

        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);

    } catch (error) {
        console.error("Download error:", error.message);
        throw new Error(error.message || "Gagal mengunduh survey");
    }
};


export const SurveiDummy = [
    {
        id: 'SRV-01',
        namaSurvei: 'Sakernas 2024',
        periode: '2024',
        status: "Selesai",
    },
    {
        id: 'SRV-02',
        namaSurvei: 'Susenas Maret 2024',
        periode: '2024',
        status: "Aktif",
    },
    {
        id: 'SRV-03',
        namaSurvei: 'Pendataan UMKM',
        periode: '2023',
        status: "Tidak Aktif",
    },
    {
        id: 'SRV-04',
        namaSurvei: 'ST2023',
        periode: '2023',
        status: "Selesai",
    },
    {
        id: 'SRV-05',
        namaSurvei: 'Sensus Ekonomi',
        periode: '2024',
        status: "Proses",
    },
    {
        id: 'SRV-06',
        namaSurvei: 'Survei Harga Konsumen',
        periode: '2023',
        status: "Selesai",
    },
    {
        id: 'SRV-07',
        namaSurvei: 'PODES',
        periode: '2022',
        status: "Tidak Aktif",
    },
    {
        id: 'SRV-08',
        namaSurvei: 'Sensus Pertanian Tahunan',
        periode: '2023',
        status: "Aktif",
    },
    {
        id: 'SRV-09',
        namaSurvei: 'Survei Pendidikan',
        periode: '2024',
        status: "Proses",
    },
    {
        id: 'SRV-10',
        namaSurvei: 'Survei Ekspor Impor',
        periode: '2024',
        status: "Aktif",
    },
    {
        id: 'SRV-11',
        namaSurvei: 'Data Kependudukan',
        periode: '2022',
        status: "Selesai",
    },
    {
        id: 'SRV-12',
        namaSurvei: 'Survei Keuangan',
        periode: '2024',
        status: "Proses",
    },
    {
        id: 'SRV-13',
        namaSurvei: 'Sensus Perumahan',
        periode: '2023',
        status: "Selesai",
    },
    {
        id: 'SRV-14',
        namaSurvei: 'Survei Migrasi',
        periode: '2022',
        status: "Tidak Aktif",
    },
    {
        id: 'SRV-15',
        namaSurvei: 'Survei Kepuasan Masyarakat',
        periode: '2024',
        status: "Aktif",
    },
    {
        id: 'SRV-16',
        namaSurvei: 'Survei IKM 2024',
        periode: '2024',
        status: "Proses",
    },
    {
        id: 'SRV-17',
        namaSurvei: 'Survei Ketahanan Pangan',
        periode: '2023',
        status: "Selesai",
    },
];
