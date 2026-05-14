import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-[#F05A28] text-white hover:bg-[#d94d20] focus:outline-none focus:ring-2 focus:ring-[#F05A28] focus:ring-offset-2',
    secondary: 'bg-[#F5F5F5] text-[#58595B] hover:bg-[#e5e5e5] focus:outline-none focus:ring-2 focus:ring-[#58595B] focus:ring-offset-2',
    outline: 'border-2 border-[#58595B] text-[#58595B] bg-transparent hover:bg-[#F5F5F5] focus:outline-none focus:ring-2 focus:ring-[#58595B] focus:ring-offset-2',
  };
  
  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
