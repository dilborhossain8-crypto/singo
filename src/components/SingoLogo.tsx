import { useState } from 'react';

interface SingoLogoProps {
  variant?: 'mark' | 'seal';
  className?: string;
}

const LOGO_SRC = '/assets/aistudio/20540d03-83bf-4ce6-ae1f-9ecb7ec45938_290f620b.jpeg';

export function SingoLogo({ variant = 'mark', className = 'w-8 h-8' }: SingoLogoProps) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <span
        className={`${className} inline-flex items-center justify-center rounded-full bg-rose-600 text-white font-display font-bold select-none`}
        aria-hidden="true"
      >
        S
      </span>
    );
  }

  return (
    <img
      src={LOGO_SRC}
      alt="Singo Group Logo"
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`${className} rounded-full object-cover shrink-0 ${
        variant === 'seal' ? 'ring-2 ring-white/15' : ''
      }`}
    />
  );
}
