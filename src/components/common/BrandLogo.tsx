import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export interface BrandLogoProps {
  variant?: 'light' | 'dark' | 'white';
  showSubtitle?: boolean;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  asLink?: boolean;
  onClick?: () => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  className = '',
  asLink = true,
  onClick
}) => {
  const [imgError, setImgError] = useState(false);

  // Horizontal logo heights preserving the natural 3:1 aspect ratio of main logo.png
  const imageHeights = {
    sm: 'h-10 sm:h-11',
    md: 'h-11 sm:h-12 lg:h-10 xl:h-12 2xl:h-14',
    lg: 'h-14 sm:h-16'
  };

  const isLight = variant === 'light' || variant === 'white';

  const content = (
    <div
      className={`inline-flex items-center flex-shrink-0 transition-transform duration-200 ${
        isLight
          ? 'bg-[#F8FAF8] px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl border border-[#C7A76C]/35 shadow-sm'
          : ''
      } ${className}`}
    >
      {!imgError ? (
        <img
          src="/assets/main%20logo.png"
          alt="Klinkaara Associates — Property Consultants and Construction"
          loading="eager"
          decoding="async"
          onError={() => setImgError(true)}
          className={`${imageHeights[size]} w-auto max-w-full object-contain object-left select-none pointer-events-none`}
        />
      ) : (
        <div className="px-3 py-1.5 rounded-lg bg-[#075E54] text-[#DFCA98] font-display font-bold text-sm tracking-wide">
          KLINKAARA ASSOCIATES
        </div>
      )}
    </div>
  );

  if (asLink) {
    return (
      <Link 
        to="/" 
        onClick={onClick}
        aria-label="Klinkaara Associates Homepage"
        className="inline-flex items-center flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#075E54] rounded-xl"
      >
        {content}
      </Link>
    );
  }

  return content;
};

