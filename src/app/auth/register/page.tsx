'use client';

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthFormWrapper from '@/components/AuthFormWrapper';
import SocialAuth from '@/components/SocialAuth';
import { toast } from 'react-toastify';
import { useState, useEffect } from 'react';

type RegisterFormData = {
  username: string;
  email: string;
  nomorTelp: string;
  password: string;
  confirmPassword: string;
  captcha: string;
};

const generateCaptcha = () => {
  return Math.random().toString(36).substring(2, 8);
};

const RegisterPage = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<RegisterFormData>();

  const password = watch('password');

  const [showPassword, setShowPassword] = useState(false);
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [strength, setStrength] = useState(0);

  useEffect(() => {
    const val =
      (password?.length > 7 ? 25 : 0) +
      (/[A-Z]/.test(password || '') ? 25 : 0) +
      (/[0-9]/.test(password || '') ? 25 : 0) +
      (/[^A-Za-z0-9]/.test(password || '') ? 25 : 0);

    setStrength(val);
  }, [password]);

  const onSubmit = (data: RegisterFormData) => {
    if (data.password !== data.confirmPassword) {
      toast.error('Password tidak cocok');
      return;
    }

    if (data.captcha !== captcha) {
      toast.error('Captcha salah');
      return;
    }

    toast.success('Register berhasil!');
    router.push('/auth/login');
  };

  return (
    <AuthFormWrapper title="Register">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

        <input {...register('username', {
          required: 'Wajib',
          minLength: { value: 3, message: 'Min 3 karakter' },
          maxLength: { value: 8, message: 'Max 8 karakter' }
        })} placeholder="Username" className="input-field" />
        {errors.username && <p className="error-message">{errors.username.message}</p>}

        <input {...register('email', {
          required: 'Wajib',
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.(com|net|co)$/,
            message: 'Format email salah'
          }
        })} placeholder="Email" className="input-field" />
        {errors.email && <p className="error-message">{errors.email.message}</p>}

        <input {...register('nomorTelp', {
          required: 'Wajib',
          minLength: { value: 10, message: 'Min 10 digit' },
          pattern: { value: /^[0-9]+$/, message: 'Harus angka' }
        })} placeholder="Nomor" className="input-field" />
        {errors.nomorTelp && <p className="error-message">{errors.nomorTelp.message}</p>}

        <div className="relative">
          <input type={showPassword ? "text" : "password"}
            {...register('password', { required: 'Wajib', minLength: { value: 8, message: 'Min 8 karakter' } })}
            placeholder="Password"
            className="input-field" />
          <span onClick={() => setShowPassword(prev => !prev)}
            className="absolute right-3 top-3 cursor-pointer">👁</span>
        </div>

        <div>Password Strength: {strength}%</div>

        <input type="password"
          {...register('confirmPassword', { required: 'Wajib' })}
          placeholder="Confirm Password"
          className="input-field" />

        <div>
          <span>{captcha}</span>
          <button type="button" onClick={() => setCaptcha(generateCaptcha())}>🔄</button>
          <input {...register('captcha', { required: 'Wajib' })} className="input-field" />
        </div>

        <button className="w-full bg-blue-600 text-white py-2 rounded-lg">
          Register
        </button>

        <SocialAuth />
      </form>

      <p className="text-center mt-4">
        Sudah punya akun? <Link href="/auth/login">Login</Link>
      </p>
    </AuthFormWrapper>
  );
};

export default RegisterPage;