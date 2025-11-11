// lib/api.ts
import axios, { AxiosHeaders } from "axios";
import * as SecureStore from "expo-secure-store";
import { API_URL } from "@/constants/config";

export const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
});

// ✅ Interceptor: agrega el token al header sin romper tipos de Axios v1
api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync("token");
  if (token) {
    // Si headers es AxiosHeaders (v1) usa .set; si no, usa objeto simple
    if (config.headers instanceof AxiosHeaders) {
      config.headers.set("Authorization", `Bearer ${token}`);
    } else {
      (config.headers ??= {} as any);
      (config.headers as any)["Authorization"] = `Bearer ${token}`;
    }
  }
  return config;
});

// (opcional) Normaliza errores a un payload simple { ok:false, mensaje: ... }
api.interceptors.response.use(
  (r) => r,
  (err) => {
    const payload = err?.response?.data ?? { ok: false, mensaje: err.message };
    return Promise.reject(payload);
  }
);
