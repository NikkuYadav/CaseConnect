import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL || "https://pulok-backend.onrender.com/api/v0",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});
