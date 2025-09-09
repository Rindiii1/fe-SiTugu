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

/**
 * Fungsi baru untuk mengunggah file Excel survei.
 * Mengirim FormData, bukan JSON.
 */
export const UploadSurveyExcel = async (formData) => {
    const response = await fetchWithAuth(`${CONFIG.BASE_URL}/survey/import-excel`, {
        method: 'POST',
        body: formData, // FormData akan secara otomatis mengatur Content-Type ke multipart/form-data
    });

    const result = await response.json();
    if (!response.ok) {
        // Melemparkan error dengan detail dari backend agar bisa ditangkap di komponen
        const error = new Error(result.message || 'Gagal mengunggah file survei');
        error.errors = result.errors; // Melampirkan detail error validasi
        throw error;
    }
    return result;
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
            throw new Error(errorText);
        }
        const blob = await response.blob();
        return { data: blob }; // Mengembalikan blob dalam bentuk objek untuk penanganan di komponen
    } catch (error) {
        console.error("Download error:", error.message);
        throw new Error(error.message || "Gagal mengunduh survey");
    }
};

