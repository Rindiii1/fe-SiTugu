import { CONFIG } from "../../config/main.config";
import { fetchWithAuth } from "../../pages/auth/fetchWithAuth";

/**
 * Helper function untuk menangani respons dari fetch.
 * Ini akan mem-parse JSON jika ada dan melempar error jika respons tidak ok.
 */
const handleResponse = async (response, defaultErrorMessage) => {
  const isJson = response.headers.get("content-type")?.includes("application/json");
  const result = isJson ? await response.json() : null;

  if (!response.ok) {
    throw new Error(result?.message || result?.error || defaultErrorMessage);
  }

  return result;
};

// --- USER MANAGEMENT ---

export const GetAllUsers = async () => {
  try {
    const response = await fetchWithAuth(`${CONFIG.BASE_URL}/users`, {
      method: "GET",
    });
    // Di GET, kita mengharapkan ada body, jadi langsung kita proses
    const result = await response.json();
    if (!response.ok) {
        throw new Error(result.message || result.error || 'Gagal mengambil data pengguna');
    }
    return result;
  } catch (error) {
    throw new Error(error.message || "Internal server error");
  }
};

export const AddUser = async (data) => {
  try {
    const response = await fetchWithAuth(`${CONFIG.BASE_URL}/register`, {
      method: "POST",
      body: JSON.stringify(data),
    });
    await handleResponse(response, 'Gagal menambahkan pengguna');
    return { message: "Pengguna berhasil ditambahkan." };
  } catch (error) {
    throw new Error(error.message || "Internal server error");
  }
};

export const UpdateUser = async (id, data) => {
  try {
    const response = await fetchWithAuth(`${CONFIG.BASE_URL}/users/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
    await handleResponse(response, 'Gagal memperbarui pengguna');
    return { message: "Pengguna berhasil diperbarui." };
  } catch (error) {
    throw new Error(error.message || "Internal server error");
  }
};

export const DeleteUser = async (id) => {
  try {
    const response = await fetchWithAuth(`${CONFIG.BASE_URL}/users/${id}`, {
      method: "DELETE",
    });
    await handleResponse(response, 'Gagal menghapus pengguna');
    return { message: "Pengguna berhasil dihapus." };
  } catch (error) {
    throw new Error(error.message || "Internal server error");
  }
};

// --- PROFILE & SPECIFIC ACTIONS ---

export const UpdateProfileRoleUser = async (data) => {
  try {
    const response = await fetchWithAuth(`${CONFIG.BASE_URL}/users/update-profile`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
    await handleResponse(response, 'Gagal memperbarui profil');
    return { message: "Profil berhasil diperbarui." };
  } catch (error) {
    throw new Error(error.message || "Internal server error");
  }
};

// --- EXCEL UPLOAD ---

/**
 * Mengupload file excel dan mengembalikan objek laporan JSON dari backend.
 */
export const UploadAnggotaSurveyExcel = async (surveyId, formData) => {
  try {
    const response = await fetchWithAuth(
      `${CONFIG.BASE_URL}/surveys/${surveyId}/anggota/import-excel`,
      {
        method: "POST",
        body: formData,
      }
    );

    // Backend mengembalikan JSON, jadi kita harus mem-parse-nya.
    const result = await handleResponse(response, 'Gagal mengunggah file Excel');
    return result; // Mengembalikan objek laporan (report)
  } catch (error) {
    // Melempar error agar ditangani oleh `catch` di komponen
    throw new Error(error.message || "Internal server error");
  }
};