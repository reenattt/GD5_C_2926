import React from 'react';
import type { ReactNode } from 'react';

interface AuthFormWrapperProps {
  title: string;
  children: ReactNode;
}

const AuthFormWrapper = ({ title, children }: AuthFormWrapperProps) => {
  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 transition-all">

      {/* TITLE */}
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
        {title}
      </h2>

      {/* SUBTITLE (optional style seperti soal) */}
      <p className="text-center text-gray-500 text-sm mb-6">
        Silakan login untuk melanjutkan
      </p>

      {/* CONTENT */}
      {children}
    </div>
  );
};

export default AuthFormWrapper;