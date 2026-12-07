import React from 'react';

interface AgronesiaMarkProps {
  variant?: 'header' | 'footer' | 'brand';
  showSubtext?: boolean;
}

export const AgronesiaMark: React.FC<AgronesiaMarkProps> = ({
  variant = 'header',
}) => {
  if (variant === 'header') {
    return (
      <img
        src="/assets/aistudio/logoagro-white_fc525ba9.png"
        alt="Agronesia Multi Trading"
        referrerPolicy="no-referrer"
        className="h-11 sm:h-12 w-auto object-contain block shrink-0 select-none"
      />
    );
  }

  if (variant === 'footer') {
    return (
      <img
        src="/assets/aistudio/logoagro-white_fc525ba9.png"
        alt="Agronesia Multi Trading"
        referrerPolicy="no-referrer"
        className="h-16 w-auto object-contain block shrink-0 select-none"
      />
    );
  }

  return (
    <img
      src="/images/agronesia/agronesia-logo.png"
      alt="Agronesia Multi Trading"
      referrerPolicy="no-referrer"
      className="h-12 w-auto object-contain block shrink-0 select-none"
    />
  );
};
