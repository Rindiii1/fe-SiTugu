import { CONFIG } from "../../config/main.config";

export const LoginUser = async ({ email, password }) => {
  try {
    const response = await fetch(`${CONFIG.BASE_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || result.error);
    }
    return result;
  } catch (error) {
    throw new Error(error.message || "Internal server error");
  }
};