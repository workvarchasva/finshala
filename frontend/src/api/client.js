const apiBaseUrl = (import.meta.env.VITE_API_URL || "/api").replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(message, statusCode, code, details) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

async function request(path, { method = "GET", body, file, signal } = {}) {
  let response;
  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      method,
      credentials: "include",
      headers: file
        ? { "Content-Type": file.type }
        : body
          ? { "Content-Type": "application/json" }
          : undefined,
      body: file ?? (body ? JSON.stringify(body) : undefined),
      signal,
    });
  } catch (error) {
    if (error.name === "AbortError") {
      throw error;
    }

    throw new ApiError(
      "Unable to reach the server. Check your connection and try again.",
      0,
      "NETWORK_ERROR",
    );
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new ApiError(
      "The server returned an invalid response. Please try again.",
      response.status,
      "INVALID_SERVER_RESPONSE",
    );
  }

  if (!response.ok) {
    const apiError = payload?.error;
    throw new ApiError(
      apiError?.message || "The request could not be completed.",
      apiError?.statusCode || response.status,
      apiError?.code || "REQUEST_FAILED",
      apiError?.details,
    );
  }

  return payload.data;
}

export const authApi = {
  currentUser: ({ signal } = {}) => request("/auth/me", { signal }),
  login: (credentials) => request("/auth/login", { method: "POST", body: credentials }),
  register: (details) => request("/auth/register", { method: "POST", body: details }),
  logout: () => request("/auth/logout", { method: "POST" }),
};

function query(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== "" && value !== undefined && value !== null) search.set(key, value);
  });
  const text = search.toString();
  return text ? `?${text}` : "";
}

export const adminApi = {
  list: (resource, params, { signal } = {}) =>
    request(`/admin/${resource}${query(params)}`, { signal }),
  get: (resource, id) => request(`/admin/${resource}/${id}`),
  create: (resource, body) => request(`/admin/${resource}`, { method: "POST", body }),
  update: (resource, id, body) => request(`/admin/${resource}/${id}`, { method: "PUT", body }),
  remove: (resource, id) => request(`/admin/${resource}/${id}`, { method: "DELETE" }),
  uploadImage: (file) => request("/admin/uploads", { method: "POST", file }),
};

export const publicApi = {
  listBlogs: (params, { signal } = {}) => request(`/blogs${query(params)}`, { signal }),
  getBlog: (slug, { signal } = {}) => request(`/blogs/${encodeURIComponent(slug)}`, { signal }),
  listTestimonials: ({ signal } = {}) => request("/testimonials?pageSize=12", { signal }),
  listVideoTestimonials: ({ signal } = {}) =>
    request("/video-testimonials?pageSize=12", { signal }),
  submitEnquiry: (details) => request("/enquiries", { method: "POST", body: details }),
};
