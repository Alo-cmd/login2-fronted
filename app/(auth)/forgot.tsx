// app/(auth)/forgot.tsx
import { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { forgot } from "@/lib/auth";
import { router } from "expo-router";

export default function Forgot() {
  const [email, setEmail] = useState("admin@demo.com");
  const [msg, setMsg] = useState("");
  const [demoToken, setDemoToken] = useState<string | undefined>();
  const [demoUrl, setDemoUrl] = useState<string | undefined>();

  const onSend = async () => {
    setMsg("");
    setDemoToken(undefined);
    setDemoUrl(undefined);
    try {
      const res = await forgot(email);
      setMsg(res.mensaje || "Revisa tu correo");
      if (res.token) setDemoToken(res.token);
      if (res.resetUrl) setDemoUrl(res.resetUrl);
    } catch (e: any) {
      setMsg(e?.mensaje || "No se pudo enviar");
    }
  };

  return (
    <View style={{ flex: 1, gap: 12, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 24, fontWeight: "700" }}>Recuperar contraseña</Text>
      <Text>Correo</Text>
      <TextInput
        style={{ borderWidth: 1, borderRadius: 8, padding: 10 }}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      {msg ? <Text>{msg}</Text> : null}

      <Pressable onPress={onSend} style={{ backgroundColor: "#2563eb", padding: 12, borderRadius: 8 }}>
        <Text style={{ color: "#fff", textAlign: "center" }}>Enviar instrucciones</Text>
      </Pressable>

      {demoToken && (
        <View style={{ marginTop: 8 }}>
          <Text style={{ fontWeight: "600" }}>Token demo:</Text>
          <Text selectable>{demoToken}</Text>
          <Pressable
            style={{ marginTop: 6 }}
            onPress={() => router.push({ pathname: "/(auth)/reset", params: { token: demoToken } })}
          >
            <Text style={{ color: "#2563eb" }}>Usar este token para restablecer</Text>
          </Pressable>
          {demoUrl ? <Text selectable style={{ marginTop: 6 }}>{demoUrl}</Text> : null}
        </View>
      )}
    </View>
  );
}
