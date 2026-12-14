/**
 * Koneksi ke Firebase (Authentication + Firestore). Konfigurasi diambil dari
 * environment variable `EXPO_PUBLIC_FIREBASE_*` — isinya ada di `.env.local`
 * (file ini TIDAK ikut ke git, lihat `.env.local.example` untuk templatenya).
 */
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, initializeAuth, type Auth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

const sudahAda = getApps().length > 0;
const app = getApps()[0] ?? initializeApp(firebaseConfig);

/**
 * `getReactNativePersistence` (untuk simpan sesi login ke AsyncStorage secara
 * eksplisit) sudah dihapus dari tipe publik `firebase/auth` sejak SDK v12 —
 * di web pakai `getAuth` biasa. Kalau API itu tetap ada di runtime (sebagian
 * versi masih mengekspornya tanpa tipe), kita pakai; kalau tidak, fallback ke
 * `getAuth` polos — SDK modern tetap auto-persist sesi di React Native tanpa ini.
 */
function buatAuth(): Auth {
  if (Platform.OS === 'web' || sudahAda) return getAuth(app);
  try {
    // require (bukan import) sengaja dipakai: getReactNativePersistence sudah
    // dihapus dari tipe publik firebase/auth sejak SDK v12, jadi import statis
    // akan gagal typecheck. require() di-resolve dengan tipe `any` oleh TS.
    const { getReactNativePersistence } = require('firebase/auth');
    if (typeof getReactNativePersistence === 'function') {
      return initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
    }
  } catch {
    // API tidak tersedia di versi SDK ini — lanjut ke fallback di bawah.
  }
  return getAuth(app);
}

export const auth = buatAuth();

export const db = getFirestore(app);
