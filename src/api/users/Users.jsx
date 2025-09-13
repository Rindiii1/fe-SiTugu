import { CONFIG } from "../../config/main.config";
import { fetchWithAuth } from "../../pages/auth/fetchWithAuth";

const handleResponse = async (response, defaultErrorMessage) => {
  const isJson = response.headers.get("content-type")?.includes("application/json");
  const result = isJson ? await response.json().catch(() => null) : null;

  if (!response.ok) {
    throw new Error(result?.message || result?.error || defaultErrorMessage);
  }

  return result;
};

export const GetAllUsers = async () => {
  const response = await fetchWithAuth(`${CONFIG.BASE_URL}/users`, {
    method: "GET",
  });
  return handleResponse(response, 'Gagal mengambil data pengguna');
};

export const AddUser = async (data) => {
  const response = await fetchWithAuth(`${CONFIG.BASE_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response;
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

export const UpdateProfileRoleUser = async (data) => {
  const response = await fetchWithAuth(`${CONFIG.BASE_URL}/users/update-profile`, {
    method: "PATCH",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  await handleResponse(response, 'Gagal memperbarui profil');
};

export const UpdateUserPassword = async (data) => {
  const response = await fetchWithAuth(`${CONFIG.BASE_URL}/update-password`, {
    method: "PUT",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  await handleResponse(response, 'Gagal memperbarui password');
};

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