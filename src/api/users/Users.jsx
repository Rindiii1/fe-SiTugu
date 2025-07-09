import { CONFIG } from "../../config/main.config";
import { fetchWithAuth } from "../../pages/auth/fetchWithAuth";

export const GetAllUsers = async () => {
    try {
        const token = localStorage.getItem(CONFIG.TOKEN_KEY);

        const response = await fetchWithAuth(`${CONFIG.BASE_URL}/users`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || result.error || 'Gagal mengambil data pengguna');
        }

        return result;
    } catch (error) {
        throw new Error(error.message || "Internal server error");
    }
};


export const DeleteUser = async (id) => {
    try {
        const token = localStorage.getItem(CONFIG.TOKEN_KEY);

        const response = await fetchWithAuth(`${CONFIG.BASE_URL}/users/${id}`, {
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
            throw new Error(result?.message || result?.error || 'Gagal menghapus pengguna');
        }

        return result || { message: "Pengguna berhasil dihapus." };

    } catch (error) {
        throw new Error(error.message || "Internal server error");
    }
};


export const UpdateUser = async (id, data) => {
    try {
        const token = localStorage.getItem(CONFIG.TOKEN_KEY);

        const response = await fetchWithAuth(`${CONFIG.BASE_URL}/users/${id}`, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data),
        });

        const isJson = response.headers.get("content-type")?.includes("application/json");
        const result = isJson ? await response.json() : null;

        if (!response.ok) {
            throw new Error(result?.message || result?.error || 'Gagal memperbarui pengguna');
        }

        return result || { message: "Pengguna berhasil diperbarui." };

    } catch (error) {
        throw new Error(error.message || "Internal server error");
    }
};

export const UpdateProfileRoleUser = async (id, data) => {
    try {
        const token = localStorage.getItem(CONFIG.TOKEN_KEY);

        const response = await fetchWithAuth(`${CONFIG.BASE_URL}/users/update-profile`, {
            method: "PATCH",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data),
        });

        const isJson = response.headers.get("content-type")?.includes("application/json");
        const result = isJson ? await response.json() : null;

        if (!response.ok) {
            throw new Error(result?.message || result?.error || 'Gagal memperbarui pengguna');
        }

        return result || { message: "Pengguna berhasil diperbarui." };

    } catch (error) {
        throw new Error(error.message || "Internal server error");
    }
};

export const AddUser = async (data) => {
  try {
    const token = localStorage.getItem(CONFIG.TOKEN_KEY);

    const response = await fetchWithAuth(`${CONFIG.BASE_URL}/register`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data),
    });

    const isJson = response.headers.get("content-type")?.includes("application/json");
    const result = isJson ? await response.json() : null;

    if (!response.ok) {
      throw new Error(result?.message || result?.error || 'Gagal menambahkan pengguna');
    }

    return result || { message: "Pengguna berhasil ditambahkan." };

  } catch (error) {
    throw new Error(error.message || "Internal server error");
  }
};
