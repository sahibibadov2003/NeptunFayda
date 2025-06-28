// const baseUrl = import.meta.env.VITE_API_BASE_URL;
// import axios from "axios";

// const axiosInstance = axios.create({
//   baseURL: baseUrl,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// axiosInstance.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("admin_access_token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// axiosInstance.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     const isUnauthorized = error.response?.status === 401;
//     const isNotLoginPage = window.location.pathname !== "/admn/login";

//     if (isUnauthorized && isNotLoginPage) {
//       localStorage.removeItem("admin_access_token");
//       window.location.href = "/admn/login";
//     }
//     return Promise.reject(error);
//   }
// );

// export default axiosInstance;
import axios from "axios";
import toast from "react-hot-toast";  

const baseUrl = import.meta.env.VITE_API_BASE_URL;

const axiosInstance = axios.create({
  baseURL: baseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  config => {
    const token = localStorage.getItem("admin_access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  response => response,
  error => {
    const status = error.response?.status;
    const isLoginPage = window.location.pathname === "/admn/login";

    if (status === 401 && isLoginPage) {
      const localized = "İstifadəçi adı və ya şifrəniz düzgün deyil";

      if (error.response.data) {
        error.response.data.message = localized;
      }
      error.message = localized;

      return Promise.reject(error);
    }

    if (status === 401 && !isLoginPage) {
      localStorage.removeItem("admin_access_token");
      window.location.href = "/admn/login";
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;

