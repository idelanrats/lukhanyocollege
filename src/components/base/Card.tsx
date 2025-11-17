
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  depth?: 'sm' | 'md' | 'lg';
}

export default function Card({ children, className = '', hover = false, depth = 'md' }: CardProps) {
  const depths = {
    sm: 'shadow-md',
    md: 'shadow-lg',
    lg: 'shadow-xl'
  };
  
  const hoverEffect = hover ? 'hover:shadow-2xl hover:-translate-y-1 transition-all duration-300' : '';
  
  return (
    <div className={`bg-white rounded-xl ${depths[depth]} ${hoverEffect} ${className}`}>
      {children}
    </div>
  );
}
