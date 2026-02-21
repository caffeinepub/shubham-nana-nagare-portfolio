import { ReactNode } from 'react';

interface CTAButtonProps {
  children: ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
}

export default function CTAButton({ children, onClick, variant = 'primary' }: CTAButtonProps) {
  const baseClasses = 'px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 active:scale-95';
  
  const variantClasses = {
    primary: 'bg-neon-cyan text-dark-bg hover:shadow-neon',
    secondary: 'bg-electric-blue text-white hover:shadow-neon-blue',
    outline: 'border-2 border-neon-cyan text-neon-cyan hover:bg-neon-cyan/10 hover:shadow-neon',
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]}`}
    >
      {children}
    </button>
  );
}
