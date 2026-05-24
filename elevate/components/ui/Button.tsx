'use client';

import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  variant?: 'primary';
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Button({ children, className = '', variant, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl cursor-pointer transition-colors duration-200 ${className}`}
    >
      {children}
    </button>
  );
}
