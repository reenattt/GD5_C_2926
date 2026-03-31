'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthFormWrapper from '@/components/AuthFormWrapper';
import SocialAuth from '@/components/SocialAuth';
import Link from 'next/link';
import { toast } from 'react-toastify';

interface LoginFormData {
  email: string;
  password: string;
  captchaInput: string;
  rememberMe?: boolean;
}

interface ErrorObject {
  email?: string;
  password?: string;
  captcha?: string;
}

const NPM = "241712926";
const EMAIL = `${NPM}@gmail.com`;

const generateCaptcha = () => Math.random().toString(36).substring(2, 8);

const LoginPage = () => {
  const router = useRouter();

  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
    captchaInput: '',
    rememberMe: false
  });

  const [errors, setErrors] = useState<ErrorObject>({});
  const [attempts, setAttempts] = useState(3);
  const [showPassword, setShowPassword] = useState(false);
  const [captcha, setCaptcha] = useState(generateCaptcha());

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors: ErrorObject = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email tidak boleh kosong';
    } else if (formData.email !== EMAIL) {
      newErrors.email = 'Email harus sesuai NPM';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password tidak boleh kosong';
    } else if (formData.password !== NPM) {
      newErrors.password = 'Password harus sesuai NPM';
    }

    if (!formData.captchaInput.trim()) {
      newErrors.captcha = 'Captcha belum diisi';
    } else if (formData.captchaInput !== captcha) {
      newErrors.captcha = 'Captcha salah';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);

      setAttempts(prev => {
        const newAttempt = Math.max(prev - 1, 0);

        toast.error(`Login Gagal! Sisa kesempatan: ${newAttempt}`, {
          position: "top-right"
        });

        if (newAttempt === 0) {
          toast.error("Kesempatan login habis!");
        }

        return newAttempt;
      });

      return;
    }

    localStorage.setItem("isLogin", "true");

    toast.success("Login Berhasil!");
    router.push('/home');
  };

  return (
    <AuthFormWrapper title="Login">

      {/* ATTEMPT */}
      <p className="text-center text-sm mb-4">
        Sisa kesempatan: {attempts}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* EMAIL */}
        <div>
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Masukan email"
            className="input-field"
          />
          {errors.email && <p className="error-message">{errors.email}</p>}
        </div>

        {/* PASSWORD */}
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Masukan password"
            className="input-field"
          />
          <span
            onClick={() => setShowPassword(prev => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
          >
            👁
          </span>
          {errors.password && <p className="error-message">{errors.password}</p>}
        </div>

        {/* REMEMBER */}
        <div className="flex justify-between text-sm">
          <label className="flex items-center gap-1">
            <input type="checkbox" name="rememberMe" onChange={handleChange} />
            Ingat Saya
          </label>
          <Link href="#" className="text-blue-600">Forgot Password?</Link>
        </div>

        {/* CAPTCHA */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-gray-100 px-3 py-1 rounded-md font-semibold">
              {captcha}
            </span>
            <button
              type="button"
              onClick={() => setCaptcha(generateCaptcha())}
              className="text-blue-600"
            >
              🔄
            </button>
          </div>

          <input
            name="captchaInput"
            value={formData.captchaInput}
            onChange={handleChange}
            placeholder="Masukan captcha"
            className="input-field"
          />
          {errors.captcha && <p className="error-message">{errors.captcha}</p>}
        </div>

        {/* LOGIN BUTTON */}
        <button
          disabled={attempts === 0}
          className={`w-full py-2.5 rounded-lg text-white font-medium ${
            attempts === 0
              ? 'bg-gray-400'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          Sign In
        </button>

        {/* RESET BUTTON */}
        <button
          type="button"
          disabled={attempts !== 0}
          onClick={() => {
            setAttempts(3);
            toast.success("Kesempatan direset!");
          }}
          className={`w-full mt-2 py-2.5 rounded-lg text-white font-medium ${
            attempts === 0
              ? 'bg-green-500 hover:bg-green-600'
              : 'bg-gray-400'
          }`}
        >
          Reset Kesempatan
        </button>

        {/* DIVIDER */}
        <div className="flex items-center gap-2 my-3">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="text-sm text-gray-500">Atau masuk dengan</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        <SocialAuth />

        <p className="text-center text-sm">
          Tidak punya akun?{' '}
          <Link href="/auth/register" className="text-blue-600">
            Daftar
          </Link>
        </p>

      </form>
    </AuthFormWrapper>
  );
};

export default LoginPage;