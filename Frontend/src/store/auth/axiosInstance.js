import axios from "axios";

const API_URL = "http://localhost:8000/api";

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// перед каждым запросом вставляем access токен
axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem('access');
    if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
});

// если access протух → обновляем через refresh
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refresh = localStorage.getItem("refresh");
        const res = await axios.post(`${API_URL}/token/refresh/`, { refresh });

        if (res.status === 200) {
          localStorage.setItem("access", res.data.access);
          originalRequest.headers["Authorization"] = `Bearer ${res.data.access}`;
          return axiosInstance(originalRequest); // повторяем запрос
        }
      } catch (err) {
        console.error("Ошибка обновления токена:", err);
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        window.location.href = "/login"; // выкидываем на авторизацию
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
