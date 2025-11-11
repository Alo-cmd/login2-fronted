// constants/config.ts
import { Platform } from "react-native";

const LAN = "http://192.168.1.64:3000"; // IP de tu PC en la red local

const DEFAULT_URL =
  Platform.select({
    web: "http://127.0.0.1:3000", // Expo Web
    android: LAN,                 // Dispositivo Android físico (Expo Go)
    ios: LAN,                     // Dispositivo iOS físico (Expo Go)
    default: LAN,
  }) ?? LAN;

// Si defines EXPO_PUBLIC_API_URL, tendrá prioridad
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? DEFAULT_URL;
