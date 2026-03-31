'use client';

import { FaGoogle, FaGithub, FaFacebook } from 'react-icons/fa';
import { toast } from 'react-toastify';

const SocialAuth = () => {
  const handleSocialLogin = (provider: string) => {
    toast.info(`${provider} Login Berhasil!`);
  };

  return (
    <div className="flex justify-center gap-4">

      {/* GOOGLE */}
      <button
        onClick={() => handleSocialLogin('Google')}
        className="p-3 rounded-full bg-red-100 hover:bg-red-200 transition"
      >
        <FaGoogle className="text-red-600 text-lg" />
      </button>

      {/* GITHUB */}
      <button
        onClick={() => handleSocialLogin('GitHub')}
        className="p-3 rounded-full bg-gray-200 hover:bg-gray-300 transition"
      >
        <FaGithub className="text-black text-lg" />
      </button>

      {/* FACEBOOK */}
      <button
        onClick={() => handleSocialLogin('Facebook')}
        className="p-3 rounded-full bg-blue-100 hover:bg-blue-200 transition"
      >
        <FaFacebook className="text-blue-600 text-lg" />
      </button>

    </div>
  );
};

export default SocialAuth;