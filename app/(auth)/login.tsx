// app/(auth)/login.tsx
import { useState } from "react";
import { View, Text, TextInput, Pressable, ActivityIndicator } from "react-native";
import { useAuth } from "@/context/AuthContext";
import { Link } from "expo-router";

export default function Login() {
  const { signIn } = useAuth();
  const [usuario, setUsuario] = useState("admin");
  const [clave, setClave] = useState("Admin123*Nuevo");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const onSubmit = async () => {
    setLoading(true);
    setMsg("");
    try {
      await signIn(usuario, clave);
    } catch (e: any) {
      // api.ts normaliza: e.mensaje, e.hasta (cuando IP bloqueada)
      const m = e?.mensaje ?? "Error de autenticación";
      const hasta = e?.hasta ? ` (hasta: ${new Date(e.hasta).toLocaleTimeString()})` : "";
      setMsg(m + hasta);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, gap: 12, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 24, fontWeight: "700" }}>Iniciar sesión</Text>

      <Text>Usuario</Text>
      <TextInput
        style={{ borderWidth: 1, borderRadius: 8, padding: 10 }}
        value={usuario}
        onChangeText={setUsuario}
        autoCapitalize="none"
      />

      <Text>Contraseña</Text>
      <TextInput
        style={{ borderWidth: 1, borderRadius: 8, padding: 10 }}
        value={clave}
        onChangeText={setClave}
        secureTextEntry
      />

      {msg ? <Text style={{ color: "crimson" }}>{msg}</Text> : null}

      <Pressable
        onPress={onSubmit}
        style={{ backgroundColor: "#2563eb", padding: 12, borderRadius: 8, opacity: loading ? 0.6 : 1 }}
        disabled={loading}
      >
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={{ color: "#fff", textAlign: "center" }}>Entrar</Text>}
      </Pressable>

      <Link href="/(auth)/forgot" style={{ color: "#2563eb", textAlign: "center", marginTop: 8 }}>
        ¿Olvidaste tu contraseña?
      </Link>
    </View>
  );
}
