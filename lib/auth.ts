// lib/auth.ts
import { api } from "@/lib/api";
import * as SecureStore from "expo-secure-store";

export type MeUser = {
  uid: number;
  usuario: string;
  rolId: number;
  rolNombre: string;
  rutaDestino?: string;
};

export async function login(usuario: string, clave: string) {
  const { data } = await api.post("/auth/login", { usuario, clave });
  const token: string | undefined = data?.token;
  if (!token) throw { ok: false, mensaje: "No se recibió token" };

  await SecureStore.setItemAsync("token", token);
  return data; // { ok, token, usuario: {...} }
}

export async function me(): Promise<MeUser> {
  const { data } = await api.get("/auth/me");
  return data.user as MeUser;
}

export async function logout() {
  await SecureStore.deleteItemAsync("token");
}

export async function forgot(email: string) {
  const { data } = await api.post("/auth/forgot", { email });
  return data; // { ok, mensaje, demo? }
}

export async function reset(token: string, nuevaClave: string) {
  const { data } = await api.post("/auth/reset", { token, nuevaClave });
  return data; // { ok, mensaje }
}
