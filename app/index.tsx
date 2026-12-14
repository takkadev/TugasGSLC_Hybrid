import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Link, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { signInWithEmailAndPassword } from 'firebase/auth';

import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { auth } from '../lib/firebase';
import { pesanErrorAuth } from '../lib/authErrors';

/** Layar Masuk — Firebase Authentication (email/password). */
export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const next: Record<string, string> = {};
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
      await signInWithEmailAndPassword(auth, email, password);
      router.replace('/beranda');
    } catch (e: any) {
      setErrors({ password: pesanErrorAuth(e.code) });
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
          <Text className="font-display text-display text-ink">Masuk</Text>
          <Text className="text-center text-body text-ink-muted">
            Kelola servis mobil kamu dalam satu tempat
          </Text>
        </View>

        <View className="w-full gap-3">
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
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            error={errors.password}
          />
        </View>

        <View className="w-full gap-3">
          <Button label={loading ? 'Memproses...' : 'Masuk'} onPress={handleSubmit} />
          <Text className="text-center text-body-s text-ink-muted">
            Belum punya akun?{' '}
            <Link href="/register" className="text-brand-text">
              Daftar sekarang
            </Link>
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
