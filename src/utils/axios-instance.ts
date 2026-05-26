import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_BACKENDLESS_API_URL}/${import.meta.env.VITE_BACKENDLESS_APP_ID}/${import.meta.env.VITE_BACKENDLESS_API_KEY}/data`,
});

export const axiosInstance1 = axios.create({
  baseURL: `${import.meta.env.VITE_BACKENDLESS_API_URL}/${import.meta.env.VITE_BACKENDLESS_API_ID1}/${import.meta.env.VITE_BACKENDLESS_API_KEY1}/data`,
});

export const instance = axios.create({
  baseURL: `${import.meta.env.VITE_FIREBASE_DB_URL}`
})