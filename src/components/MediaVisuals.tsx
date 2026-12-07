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
        className={`relative overflow-hidden bg-[#e6ecd5] flex flex-col items-center justify-center p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sprout className="w-8 h-8 text-[#07503f] mb-2" strokeWidth={1.5} />
        <p className="text-xs text-[#353535] max-w-[26ch] leading-relaxed">{alt}</p>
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
      className={`relative w-full h-full bg-[#eaf1f7] rounded-[14px] p-5 flex flex-col justify-between border border-[#c3cda7]/60 ${className}`}
      role="img"
      aria-label="Schematic diagram of controlled greenhouse, fertigation, irrigation, and environmental monitoring systems"
    >
      <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.04em] uppercase text-[#123b65]">
        <span>System Architecture</span>
        <span>Site-Matched Controls</span>
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full h-auto my-3"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Greenhouse frame */}
        <path
          d="M36 92L210 26L384 92V186H36V92Z"
          stroke="#123b65"
          strokeWidth="2"
          fill="#ffffff"
          fillOpacity="0.65"
        />
        <line x1="210" y1="26" x2="210" y2="186" stroke="#c3cda7" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="36" y1="92" x2="384" y2="92" stroke="#c3cda7" strokeWidth="1.5" />

        {/* Environmental sensor node */}
        <rect x="165" y="54" width="90" height="26" rx="13" fill="#07503f" />
        <text x="210" y="71" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="600">
          Climate Sensors
        </text>

        {/* Fertigation & pump block */}
        <rect x="58" y="114" width="112" height="52" rx="10" fill="#e6ecd5" stroke="#237a55" strokeWidth="1.5" />
        <text x="114" y="137" textAnchor="middle" fill="#212529" fontSize="11" fontWeight="600">
          Fertigation Unit
        </text>
        <text x="114" y="153" textAnchor="middle" fill="#353535" fontSize="9.5">
          Dosing &amp; Mixing
        </text>

        {/* Irrigation distribution */}
        <path d="M170 140H242" stroke="#237a55" strokeWidth="2" />
        <polygon points="242,135 250,140 242,145" fill="#237a55" />

        <rect x="252" y="114" width="112" height="52" rx="10" fill="#fceace" stroke="#353535" strokeWidth="1.2" />
        <text x="308" y="137" textAnchor="middle" fill="#212529" fontSize="11" fontWeight="600">
          Drip Irrigation
        </text>
        <text x="308" y="153" textAnchor="middle" fill="#353535" fontSize="9.5">
          Controlled Root Zone
        </text>
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#353535] border-t border-[#c3cda7]/50 pt-3">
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
      className={`bg-[#ffffff] border border-[#c3cda7] rounded-[20px] p-6 sm:p-8 ${className}`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6 pb-4 border-b border-[#efefef]">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.06em] text-[#237a55]">
            Production Workflow Architecture
          </p>
          <h4 className="font-editorial text-2xl sm:text-3xl font-normal text-[#212529] mt-1">
            Modular Soilblock Press Line
          </h4>
        </div>
        <span className="text-xs text-[#6d6d6d] tabular-nums">
          Drive Record: 8.5 HP · 3 Single-Phase Motors
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stages.map((s) => (
          <div
            key={s.step}
            className="bg-[#f1efdf] rounded-[14px] p-4 flex flex-col justify-between"
          >
            <span className="text-xs font-semibold text-[#07503f] tabular-nums">
              {s.step}
            </span>
            <div className="mt-4">
              <p className="text-sm font-semibold text-[#212529]">{s.name}</p>
              <p className="text-xs text-[#353535] mt-1 leading-relaxed">{s.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
