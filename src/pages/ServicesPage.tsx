import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PageRoute, SERVICE_PILLARS } from '../data/agronesiaData';
import { AgTechSchematic, EditorialPhoto } from '../components/MediaVisuals';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, hash?: string, query?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#f1efdf]">
      {/* Page Hero */}
      <section className="bg-[#07503f] text-white on-dark py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#e8fe85] mb-4">
            Our Services
          </p>
          <h1 className="font-editorial font-light text-[44px] sm:text-[62px] leading-[1.04] tracking-[-0.014em] text-white text-balance max-w-[18ch]">
            Five Integrated Agricultural Services.
          </h1>
          <p className="mt-5 text-[18px] leading-[1.58] text-white/85 max-w-[58ch]">
            From Soilblock nursery operations and contract farming partnerships
            to domestic and international commodity trading, post-harvest
            development, and applied agricultural research.
          </p>

          {/* Interactive Jump Tabs */}
          <div className="mt-9 flex flex-wrap items-center gap-2.5">
            {SERVICE_PILLARS.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => scrollToSection(service.id)}
                className="rounded-full bg-white/10 border border-white/25 text-white px-5 py-2 text-[13px] font-medium whitespace-nowrap hover:bg-white hover:text-[#212529] transition-colors"
              >
                {service.number}. {service.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Five Service Detailed Sections */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-12">
        {SERVICE_PILLARS.map((service, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              style={{ backgroundColor: service.cardSurface }}
              className="rounded-[24px] p-7 sm:p-11 scroll-mt-24 border border-[#c3cda7]/40"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div
                  className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}
                >
                  <div className="rounded-[18px] overflow-hidden bg-white">
                    {service.id === 'research-development' ? (
                      <div className="aspect-[4/3]">
                        <AgTechSchematic />
                      </div>
                    ) : (
                      <EditorialPhoto
                        src={service.image}
                        alt={service.imageAlt}
                        aspectClass="aspect-[4/3]"
                        imgClassName={
                          service.id === 'nursery-soilblock'
                            ? 'object-contain bg-white p-4'
                            : 'object-cover'
                        }
                      />
                    )}
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 space-y-5 ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#07503f]">
                    <span className="tabular-nums">{service.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.introLine}</span>
                    {service.status && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#123b65]">
                          Status: In Development
                        </span>
                      </>
                    )}
                  </div>

                  <h2 className="font-editorial font-light text-[36px] sm:text-[44px] leading-[1.08] text-[#212529]">
                    {service.title}
                  </h2>

                  <p className="text-[16px] sm:text-[17px] leading-[1.62] text-[#353535] max-w-[54ch]">
                    {service.fullDesc}
                  </p>

                  <ul className="space-y-2.5 pt-2">
                    {service.focusPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[15px] text-[#212529]"
                      >
                        <Check
                          className="w-4 h-4 text-[#237a55] mt-1 shrink-0"
                          strokeWidth={2}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate(
                          '/contact',
                          undefined,
                          `?category=${encodeURIComponent(
                            service.inquiryCategory,
                          )}&topic=${encodeURIComponent(service.title)}`,
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-[#07503f] text-white px-7 py-3 text-[14px] font-semibold tracking-[0.02em] whitespace-nowrap hover:bg-[#123b65] transition-colors"
                    >
                      <span>{service.ctaService}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
