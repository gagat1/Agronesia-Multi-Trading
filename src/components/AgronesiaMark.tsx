import React from 'react';

interface AgronesiaMarkProps {
  variant?: 'header' | 'footer' | 'brand';
  showSubtext?: boolean;
}

export const AgronesiaMark: React.FC<AgronesiaMarkProps> = ({
  variant = 'header',
  showSubtext = false,
}) => {
  const isDarkSurface = variant === 'header' || variant === 'footer';
  const leftLeafColor = isDarkSurface ? '#e8fe85' : '#65a817';
  const rightLeafColor = isDarkSurface ? '#ffffff' : '#123b65';
  const wordColor = isDarkSurface ? '#ffffff' : '#123b65';
  const subColor = isDarkSurface ? 'rgba(255,255,255,0.82)' : '#212529';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width="30"
        height="26"
        viewBox="0 0 64 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Left leaf (adapted from official Agronesia logo Page 19) */}
        <path
          d="M20.5 4C11.5 16.2 8.2 31.8 18.6 43.8C16.2 33.4 18.2 22.8 25.4 15.8C22.4 23.2 21.4 31.4 23.4 39.2C27.2 31.2 29.8 22.8 31.6 15.6C28.8 10.6 24.8 6.8 20.5 4Z"
          fill={leftLeafColor}
        />
        {/* Right primary leaf */}
        <path
          d="M52.8 7.6C39.8 17.8 23.4 24.4 23.4 41.2C23.4 45.8 24.8 49.4 27.6 52C34.2 44.6 38.4 33.6 46.8 25.8C39.2 34.8 35.6 43.2 31.8 51.8C49.6 51.6 58.6 34.4 52.8 7.6Z"
          fill={rightLeafColor}
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className="text-[21px] font-bold tracking-[-0.03em]"
          style={{ color: wordColor }}
        >
          agronesia
        </span>
        {showSubtext && (
          <span
            className="text-[11px] font-normal tracking-[0.04em] mt-0.5"
            style={{ color: subColor }}
          >
            multi trading
          </span>
        )}
      </span>
    </span>
  );
};
