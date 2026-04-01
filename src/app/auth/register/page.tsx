'use client';

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthFormWrapper from '@/components/AuthFormWrapper';
import SocialAuth from '@/components/SocialAuth';
import { toast } from 'react-toastify';

type RegisterFormData = {
  username: string;
  email: string;
  nomorTelp: string;
  password: string;
  confirmPassword: string;
  captcha: string;
};

const DEFAULT_CAPTCHA = 'AbCdEf';

const RegisterPage = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<RegisterFormData>();

  const password = watch('password');

  const onSubmit = (data: RegisterFormData) => {
    if (data.password !== data.confirmPassword) {
      toast.error('Password tidak cocok');
      return;
    }

    if (data.captcha !== DEFAULT_CAPTCHA) {
      toast.error('Captcha salah');
      return;
    }

    toast.success('Register berhasil!');
    router.push('/auth/login');
  };

  return (
    <AuthFormWrapper title="Register">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

        <input {...register('username', { required: 'Username wajib' })} placeholder="Username" className="input-field" />
        {errors.username && <p className="error-message">{errors.username.message}</p>}

        <input {...register('email', { required: 'Email wajib' })} placeholder="Email" className="input-field" />
        {errors.email && <p className="error-message">{errors.email.message}</p>}

        <input {...register('nomorTelp', { required: 'Nomor wajib' })} placeholder="Nomor" className="input-field" />

        <input type="password" {...register('password')} placeholder="Password" className="input-field" />

        <input type="password" {...register('confirmPassword')} placeholder="Confirm Password" className="input-field" />

        <div>
          <span>{DEFAULT_CAPTCHA}</span>
          <input {...register('captcha', { required: 'Captcha wajib' })} className="input-field" />
        </div>

        <button className="w-full bg-blue-600 text-white py-2.5 rounded-lg">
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