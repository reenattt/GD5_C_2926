'use client';

import { FaGoogle, FaGithub, FaFacebook, FaCheck } from 'react-icons/fa';
import { toast } from 'react-toastify';

const SocialAuth = () => {
  const handleSocialLogin = (provider: string) => {
    toast.info(`${provider} Login Berhasil!`, {
      icon: <FaCheck className="text-green-400" />,
    });
  };

  return (
    <div className="flex justify-center gap-4">
      <button onClick={() => handleSocialLogin('Google')} className="p-3 bg-gray-100 rounded-full">
        <FaGoogle />
      </button>
      <button onClick={() => handleSocialLogin('GitHub')} className="p-3 bg-gray-100 rounded-full">
        <FaGithub />
      </button>
      <button onClick={() => handleSocialLogin('Facebook')} className="p-3 bg-gray-100 rounded-full">
        <FaFacebook />
      </button>
    </div>
  );
};

export default SocialAuth;