import { ReactNode, CSSProperties } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  style?: CSSProperties;
}

export default function Card({
  children,
  className = '',
  hover = true,
  onClick,
  style,
}: CardProps) {
  return (
    <div
      onClick={onClick}
      style={style}
      className={`bg-white rounded-2xl p-6 shadow-soft transition-all duration-300 ${
        hover ? 'hover:shadow-soft-lg hover:scale-105 cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
