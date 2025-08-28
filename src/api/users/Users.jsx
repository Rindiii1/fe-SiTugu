import { CONFIG } from "../../config/main.config";
import { fetchWithAuth } from "../../pages/auth/fetchWithAuth";

/**
 * Helper function untuk menangani respons dari fetch.
 * Ini akan mem-parse JSON jika ada dan melempar error jika respons tidak ok.
 */
const handleResponse = async (response, defaultErrorMessage) => {
  const isJson = response.headers.get("content-type")?.includes("application/json");
  // Coba parse JSON, jika gagal (misal body kosong), kembalikan null
  const result = isJson ? await response.json().catch(() => null) : null;

  if (!response.ok) {
    // Gunakan pesan error dari backend jika ada, jika tidak, gunakan pesan default
    throw new Error(result?.message || result?.error || defaultErrorMessage);
  }

  return result;
};

// --- USER MANAGEMENT ---

export const GetAllUsers = async () => {
  const response = await fetchWithAuth(`${CONFIG.BASE_URL}/users`, {
    method: "GET",
  });
  return handleResponse(response, 'Gagal mengambil data pengguna');
};

export const AddUser = async (data) => {
  const response = await fetchWithAuth(`${CONFIG.BASE_URL}/register`, {
    method: "POST",
    body: JSON.stringify(data),
  });
  await handleResponse(response, 'Gagal menambahkan pengguna');
};

export const UpdateUser = async (id, data) => {
  const response = await fetchWithAuth(`${CONFIG.BASE_URL}/users/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
  await handleResponse(response, 'Gagal memperbarui pengguna');
};

export const DeleteUser = async (id) => {
  const response = await fetchWithAuth(`${CONFIG.BASE_URL}/users/${id}`, {
    method: "DELETE",
  });
  await handleResponse(response, 'Gagal menghapus pengguna');
};

// --- PROFILE & SPECIFIC ACTIONS ---

// <-- FUNGSI YANG HILANG & DIPERBAIKI DITAMBAHKAN DI SINI
export const UpdateProfileRoleUser = async (data) => {
  const response = await fetchWithAuth(`${CONFIG.BASE_URL}/users/update-profile`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
  await handleResponse(response, 'Gagal memperbarui profil');
};


// --- EXCEL UPLOAD ---

/**
 * Mengupload file excel pengguna dan mengembalikan objek laporan JSON dari backend.
 */
export const UploadAnggotaSurveyExcel = async (formData) => {
  const response = await fetchWithAuth(
    `${CONFIG.BASE_URL}/users/import-excel`,
    {
      method: "POST",
      body: formData,
    }
  );
  return handleResponse(response, 'Gagal mengunggah file Excel');
};