import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:4000",
});

/* 🔐 token */
API.interceptors.request.use(
  (req) => {
    const token = localStorage.getItem("token");
    if (token) {
      req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
  },
  (error) => Promise.reject(error)
);

/* ===== Auth ===== */
export const Login = (data) => API.post("/auth/login", data);
export const signupSeller = (data) => API.post("/auth/register", data);

export default API;
