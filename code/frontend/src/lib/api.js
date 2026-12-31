const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// Fungsi utama untuk mengirim request
async function request(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  // Mengubah response menjadi JSON
  const data = response.status === 204 ? null : await response.json();

  // Memeriksa apakah request berhasil
  if (!response.ok) {
    throw new Error(data?.message || "Terjadi kesalahan");
  }

  return data;
}

// Kumpulan fungsi HTTP
export const api = {
  get: (endpoint) =>
    request(endpoint, {
      method: "GET",
    }),

  post: (endpoint, body) =>
    request(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  patch: (endpoint, body) =>
    request(endpoint, {
      method: "PATCH",
      body: JSON.stringify(body),
    }),

  put: (endpoint, body) =>
    request(endpoint, {
      method: "PUT",
      body: JSON.stringify(body),
    }),

  delete: (endpoint) =>
    request(endpoint, {
      method: "DELETE",
    }),
};

export function saveAuthSession(token, user) {
  localStorage.setItem("kost_token", token);
  localStorage.setItem("kost_user", JSON.stringify(user));
}

export function clearAuthSession() {
  localStorage.removeItem("kost_token");
  localStorage.removeItem("kost_user");
}

export function getStoredUser() {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("kost_user");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
