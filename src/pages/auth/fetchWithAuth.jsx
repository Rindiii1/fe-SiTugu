import { CONFIG } from "../../config/main.config";

export const fetchWithAuth = async (url, options = {}) => {
  const token = localStorage.getItem(CONFIG.TOKEN_KEY);
  const authHeaders = {
    Authorization: `Bearer ${token}`,
    ...options.headers,
  };

  const response = await fetch(url, {
    ...options,
    headers: authHeaders,
  });

  // Jika token expired dan ada refresh token
  if (response.status === 401) {
    const refreshToken = localStorage.getItem(CONFIG.REFRESH_TOKEN_KEY);

    if (!refreshToken) {
      // Auto logout atau redirect
      window.location.href = "/login";
      return;
    }

    // Coba refresh token
    const refreshRes = await fetch(`${CONFIG.BASE_URL}/refresh-token`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${refreshToken}`,
        "Content-Type": "application/json",
      },
    });

    if (!refreshRes.ok) {
      // Gagal refresh: logout
      localStorage.clear();
      window.location.href = "/login";
      return;
    }

    const result = await refreshRes.json();
    localStorage.setItem(CONFIG.TOKEN_KEY, result.access_token);
    if (result.refresh_token) {
      localStorage.setItem(CONFIG.REFRESH_TOKEN_KEY, result.refresh_token);
    }

    // Coba ulangi fetch asli dengan token baru
    const retryRes = await fetch(url, {
      ...options,
      headers: {
        ...authHeaders,
        Authorization: `Bearer ${result.access_token}`,
      },
    });

    return retryRes;
  }

  return response;
};