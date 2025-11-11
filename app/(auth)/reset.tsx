// app/(auth)/reset.tsx
import { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { reset } from "@/lib/auth";
import { useLocalSearchParams, router } from "expo-router";

export default function Reset() {
  const params = useLocalSearchParams<{ token?: string }>();
  const [token, setToken] = useState(params.token ?? "");
  const [nueva, setNueva] = useState("");
  const [msg, setMsg] = useState("");

  const onSubmit = async () => {
    setMsg("");
    try {
      const r = await reset(token.trim(), nueva);
      setMsg(r.mensaje || "Contraseña actualizada");
      router.replace("/(auth)/login");
    } catch (e: any) {
      setMsg(e?.mensaje || "Error al restablecer");
    }
  };

  return (
    <View style={{ flex: 1, gap: 12, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 24, fontWeight: "700" }}>Nueva contraseña</Text>

      <Text>Token</Text>
      <TextInput style={{ borderWidth: 1, borderRadius: 8, padding: 10 }} value={token} onChangeText={setToken} />

      <Text>Nueva contraseña</Text>
      <TextInput
        style={{ borderWidth: 1, borderRadius: 8, padding: 10 }}
        value={nueva}
        onChangeText={setNueva}
        secureTextEntry
      />

      {msg ? <Text>{msg}</Text> : null}

      <Pressable onPress={onSubmit} style={{ backgroundColor: "#2563eb", padding: 12, borderRadius: 8 }}>
        <Text style={{ color: "#fff", textAlign: "center" }}>Actualizar</Text>
      </Pressable>
    </View>
  );
}
