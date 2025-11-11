import { View, Text, Pressable } from "react-native";
import { useAuth } from "@/context/AuthContext";

export default function UserHome() {
  const { user, signOut } = useAuth();
  return (
    <View style={{ flex: 1, gap: 12, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Inicio (Usuario)</Text>
      <Text>Usuario: {user?.usuario}</Text>
      <Text>Rol: {user?.rolNombre}</Text>
      <Pressable onPress={signOut} style={{ backgroundColor: "#ef4444", padding: 12, borderRadius: 8 }}>
        <Text style={{ color: "#fff", textAlign: "center" }}>Cerrar sesión</Text>
      </Pressable>
    </View>
  );
}
