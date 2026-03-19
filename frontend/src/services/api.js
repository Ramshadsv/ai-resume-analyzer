import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
  timeout: 120000, // 2 minutes for AI processing
});

// Request interceptor
API.interceptors.request.use((config) => {
  return config;
});

// Response interceptor
API.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.error ||
      error.message ||
      "Something went wrong";
    return Promise.reject(new Error(message));
  }
);

export const resumeAPI = {
  // Upload and analyze resume
  upload: (file, onProgress) => {
    const formData = new FormData();
    formData.append("resume", file);

    return API.post("/resumes/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
      onUploadProgress: (progressEvent) => {
        const percent = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onProgress && onProgress(percent);
      },
    });
  },

  // Get all resumes
  getAll: () => API.get("/resumes"),

  // Get single resume
  getById: (id) => API.get(`/resumes/${id}`),

  // Delete resume
  delete: (id) => API.delete(`/resumes/${id}`),

  // Get stats
  getStats: () => API.get("/resumes/stats"),

  // Health check
  health: () => API.get("/health"),
};
