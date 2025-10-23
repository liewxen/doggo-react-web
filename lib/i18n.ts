export const locales = ['en', 'ms'] as const;
export type Locale = typeof locales[number];

export const translations = {
  en: {
    login: {
      title: 'Welcome Back',
      subtitle: 'Sign in to your account',
      email: 'Email',
      password: 'Password',
      emailPlaceholder: 'Enter your email',
      passwordPlaceholder: 'Enter your password',
      signIn: 'Sign In',
      forgotPassword: 'Forgot your password?',
      noAccount: "Don't have an account?",
      signUp: 'Sign up',
      rememberMe: 'Remember me',
    },
    common: {
      loading: 'Loading...',
      error: 'Something went wrong',
      close: 'Close',
    },
  },
  ms: {
    login: {
      title: 'Selamat Datang Kembali',
      subtitle: 'Masuk ke akun Anda',
      email: 'Email',
      password: 'Kata Sandi',
      emailPlaceholder: 'Masukkan email Anda',
      passwordPlaceholder: 'Masukkan kata sandi Anda',
      signIn: 'Masuk',
      forgotPassword: 'Lupa kata sandi?',
      noAccount: 'Belum punya akun?',
      signUp: 'Daftar',
      rememberMe: 'Ingat saya',
    },
    common: {
      loading: 'Memuat...',
      error: 'Terjadi kesalahan',
      close: 'Tutup',
    },
  },
} as const;

export function getTranslations(locale: Locale) {
  return translations[locale] || translations.en;
}