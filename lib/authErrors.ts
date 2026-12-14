/** Pesan error Firebase Auth diterjemahkan ke Bahasa Indonesia yang mudah dibaca. */
export function pesanErrorAuth(kode: string): string {
  switch (kode) {
    case 'auth/invalid-email':
      return 'Format email tidak valid';
    case 'auth/user-not-found':
    case 'auth/invalid-credential':
      return 'Email atau kata sandi salah';
    case 'auth/wrong-password':
      return 'Kata sandi salah';
    case 'auth/email-already-in-use':
      return 'Email ini sudah terdaftar';
    case 'auth/weak-password':
      return 'Kata sandi minimal 6 karakter';
    case 'auth/too-many-requests':
      return 'Terlalu banyak percobaan, coba lagi nanti';
    case 'auth/network-request-failed':
      return 'Koneksi internet bermasalah';
    default:
      return 'Terjadi kesalahan, coba lagi';
  }
}
