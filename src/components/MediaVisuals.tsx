import React, { useState } from 'react';
import { Sprout } from 'lucide-react';

interface EditorialPhotoProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  aspectClass?: string;
}

export const EditorialPhoto: React.FC<EditorialPhotoProps> = ({
  src,
  alt,
  className = '',
  imgClassName = 'object-cover',
  loading = 'lazy',
  aspectClass = 'aspect-[4/3]',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-[#DCEBE4] flex flex-col items-center justify-center p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sprout className="w-8 h-8 text-[#237A55] mb-2" strokeWidth={1.75} />
        <p className="text-xs text-[#263746] max-w-[26ch] leading-relaxed">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full transition-transform duration-500 ease-out ${imgClassName}`}
      />
    </div>
  );
};

export const AgTechSchematic: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div
      className={`relative w-full h-full bg-[#EAF1F7] rounded-xl p-5 flex flex-col justify-between border border-[#123B65]/12 ${className}`}
      role="img"
      aria-label="Schematic diagram of controlled greenhouse, fertigation, irrigation, and environmental monitoring systems"
    >
      <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.05em] uppercase text-[#123B65]">
        <span>System Architecture</span>
        <span className="text-[#237A55]">Site-Matched Controls</span>
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full h-auto my-3"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M36 92L210 26L384 92V186H36V92Z"
          stroke="#123B65"
          strokeWidth="2"
          fill="#FFFFFF"
          fillOpacity="0.85"
        />
        <line x1="210" y1="26" x2="210" y2="186" stroke="#123B65" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="36" y1="92" x2="384" y2="92" stroke="#123B65" strokeOpacity="0.25" strokeWidth="1.5" />

        <rect x="160" y="54" width="100" height="26" rx="6" fill="#123B65" />
        <text x="210" y="71" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600">
          Climate Sensors
        </text>

        <rect x="58" y="114" width="112" height="52" rx="8" fill="#DCEBE4" stroke="#237A55" strokeWidth="1.5" />
        <text x="114" y="137" textAnchor="middle" fill="#123B65" fontSize="11" fontWeight="700">
          Fertigation Unit
        </text>
        <text x="114" y="153" textAnchor="middle" fill="#263746" fontSize="9.5">
          Dosing &amp; Mixing
        </text>

        <path d="M170 140H242" stroke="#237A55" strokeWidth="2" />
        <polygon points="242,135 250,140 242,145" fill="#237A55" />

        <rect x="252" y="114" width="112" height="52" rx="8" fill="#FFFFFF" stroke="#123B65" strokeWidth="1.5" />
        <text x="308" y="137" textAnchor="middle" fill="#123B65" fontSize="11" fontWeight="700">
          Drip Irrigation
        </text>
        <text x="308" y="153" textAnchor="middle" fill="#263746" fontSize="9.5">
          Controlled Root Zone
        </text>
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#263746] border-t border-[#123B65]/12 pt-3">
        <span>Greenhouse · Irrigation · Fertigation · Automation</span>
      </div>
    </div>
  );
};

export const SoilblockMachineSchematic: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const stages = [
    { step: '01', name: 'Material Mixing', detail: 'Homogeneous substrate blend' },
    { step: '02', name: 'Conveyor Transfer', detail: 'Controlled feed into mould head' },
    { step: '03', name: 'Modular Pressing', detail: 'Configurations 3, 4, 5 & 6' },
    { step: '04', name: 'Output Conveyor', detail: 'Tray staging for nursery flow' },
  ];

  return (
    <div
      className={`bg-[#FFFFFF] border border-[#123B65]/12 rounded-2xl p-6 sm:p-8 shadow-xs ${className}`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6 pb-4 border-b border-[#EAF1F7]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#237A55]">
            Production Workflow Architecture
          </p>
          <h4 className="text-xl sm:text-2xl font-bold tracking-[-0.015em] text-[#123B65] mt-1">
            Modular Soilblock Press Line
          </h4>
        </div>
        <span className="text-xs font-medium text-[#263746]/80 tabular-nums">
          Drive Record: 8.5 HP · 3 Single-Phase Motors
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stages.map((s) => (
          <div
            key={s.step}
            className="bg-[#EAF1F7] rounded-xl p-4 flex flex-col justify-between border border-[#123B65]/10"
          >
            <span className="text-xs font-bold text-[#237A55] tabular-nums">
              {s.step}
            </span>
            <div className="mt-4">
              <p className="text-sm font-bold text-[#123B65]">{s.name}</p>
              <p className="text-xs text-[#263746] mt-1 leading-relaxed">{s.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
