import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const baseClasses = 'font-semibold rounded-full transition-all duration-300 inline-block';

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variantClasses = {
    primary: 'bg-gradient-to-r from-orange-600 to-orange-500 text-white hover:shadow-glow-orange hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed',
    secondary: 'bg-gradient-to-r from-teal-600 to-teal-500 text-white hover:shadow-glow-teal hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed',
    outline: 'border-2 border-orange-600 text-orange-600 hover:bg-orange-50 disabled:opacity-50 disabled:cursor-not-allowed',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
