import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  alt?: string;
}

const sizeClasses = {
  sm: 'h-7 w-7',
  md: 'h-8 w-8 sm:h-9 sm:w-9',
  lg: 'h-10 w-10',
  xl: 'h-12 w-12',
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  alt = 'DevProfile AI Logo',
}) => {
  return (
    <img
      src="/logo.png"
      alt={alt}
      className={`${sizeClasses[size]} shrink-0 object-contain select-none transition-transform duration-200 ${className}`}
      draggable={false}
    />
  );
};
