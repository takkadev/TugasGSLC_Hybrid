import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';

import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { auth } from '../lib/firebase';
import { pesanErrorAuth } from '../lib/authErrors';

/** Layar Daftar — Firebase Authentication (buat akun baru + simpan nama). */
export default function RegisterScreen() {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const next: Record<string, string> = {};
    if (nama.trim().length < 3) {
      next.nama = 'Nama minimal 3 karakter';
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      next.email = 'Email kurang lengkap. Contoh: budi@email.com';
    }
    if (password.length < 6) {
      next.password = 'Kata sandi minimal 6 karakter';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit() {
    if (!validate()) return;
    setLoading(true);
    try {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(credential.user, { displayName: nama.trim() });
      router.replace('/beranda');
    } catch (e: any) {
      setErrors({ email: pesanErrorAuth(e.code) });
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView
      className="flex-1 bg-surface"
      contentContainerClassName="min-h-full items-center justify-center px-6 py-10"
    >
      <View className="w-full max-w-[400px] items-center gap-6 rounded-card border border-line-soft bg-surface-raised p-6">
        <View className="items-center gap-1.5">
          <View className="h-12 w-12 items-center justify-center rounded-pill bg-brand-tint">
            <Ionicons name="build" size={22} color="#FF7A45" />
          </View>
          <Text className="font-display text-title text-ink">MontirKu</Text>
        </View>

        <View className="w-full items-center gap-0.5">
          <Pressable
            onPress={() => router.back()}
            className="mb-2 min-h-[32px] w-full flex-row items-center justify-center"
          >
            <Text className="text-brand-text">← Kembali</Text>
          </Pressable>
          <Text className="font-display text-display text-ink">Daftar akun</Text>
          <Text className="text-center text-body text-ink-muted">
            Isi data diri untuk mulai booking servis
          </Text>
        </View>

        <View className="w-full gap-3">
          <Input
            label="Nama"
            placeholder="Budi Santoso"
            value={nama}
            onChangeText={setNama}
            error={errors.nama}
          />
          <Input
            label="Email"
            placeholder="nama@email.com"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            error={errors.email}
          />
          <Input
            label="Kata sandi"
            placeholder="••••••••"
            helper="Minimal 6 karakter"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            error={errors.password}
          />
        </View>

        <Button label={loading ? 'Memproses...' : 'Daftar'} onPress={handleSubmit} />
      </View>
    </ScrollView>
  );
}
