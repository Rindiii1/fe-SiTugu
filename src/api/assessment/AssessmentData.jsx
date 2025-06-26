import { CONFIG } from "../../config/main.config";
import { fetchWithAuth } from "../../pages/auth/fetchWithAuth";

export const GetAllAssessment = async () => {
    try {
        const token = localStorage.getItem(CONFIG.TOKEN_KEY);

        const response = await fetchWithAuth(`${CONFIG.BASE_URL}/data-penilaian`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || result.error || 'Gagal mengambil data penilaian');
        }

        return result;
    } catch (error) {
        throw new Error(error.message || "Internal server error");
    }
};


export const GetAssessmentByMeAndSurveyId = async (surveyId) => {
    try {
        const token = localStorage.getItem(CONFIG.TOKEN_KEY);

        const response = await fetchWithAuth(`${CONFIG.BASE_URL}/data-penilaian/me/${surveyId}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || result.error || 'Gagal mengambil data penilaian berdasarkan surveyId');
        }

        return result;
    } catch (error) {
        throw new Error(error.message || "Internal server error");
    }
};


export const DeleteAssessment = async (id) => {
    try {
        const token = localStorage.getItem(CONFIG.TOKEN_KEY);

        const response = await fetchWithAuth(`${CONFIG.BASE_URL}/data-penilaian/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        const text = await response.text();
        const result = text ? JSON.parse(text) : {};

        if (!response.ok) {
            throw new Error(result.message || result.error || 'Gagal menghapus data penilaian');
        }

        return result;
    } catch (error) {
        throw new Error(error.message || "Internal server error");
    }
};


export const AddManyAssessment = async (id_survey, data) => {
  try {
    const token = localStorage.getItem(CONFIG.TOKEN_KEY);

    const response = await fetchWithAuth(`${CONFIG.BASE_URL}/data-penilaian/bulk/${id_survey}`, {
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
      throw new Error(result?.message || result?.error || "Gagal menambahkan penilaian");
    }

    return result || { message: "Penilaian berhasil ditambahkan." };

  } catch (error) {
    throw new Error(error.message || "Internal server error");
  }
};
