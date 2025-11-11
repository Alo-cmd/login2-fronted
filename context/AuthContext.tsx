// context/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";
import { useRouter } from "expo-router";
import { login as apiLogin, me as apiMe, logout as apiLogout, type MeUser } from "@/lib/auth";

type AuthCtx = {
  user: MeUser | null;
  loading: boolean;
  signIn: (usuario: string, clave: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const Ctx = createContext<AuthCtx>({} as any);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<MeUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const token = await SecureStore.getItemAsync("token");
      if (token) {
        const u = await apiMe();
        setUser(u);
      }
      setLoading(false);
    })();
  }, []);

  const signIn = async (usuario: string, clave: string) => {
    await apiLogin(usuario, clave);                // guarda token internamente
    const u = await apiMe();                       // refresca usuario
    setUser(u);

    // Destino por rol (el backend también manda ruta; usamos cualquiera de las dos)
    const destination =
      u.rutaDestino ??
      (u.rolNombre === "administrador" ? "/(admin)/home" : "/(user)/home");

    // Expo Router v3 exige rutas tipadas; si vienen dinámicas, navega con objeto y castea.
    router.replace({ pathname: destination as any });
  };

  const signOut = async () => {
    await apiLogout();
    await SecureStore.deleteItemAsync("token");
    setUser(null);
    router.replace({ pathname: "/(auth)/login" as any });
  };

  return (
    <Ctx.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </Ctx.Provider>
  );
}
