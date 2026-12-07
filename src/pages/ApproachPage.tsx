import React from 'react';
import { ArrowRight, Compass, Link2, Sprout, Wrench } from 'lucide-react';
import { APPROACH_STEPS, PageRoute } from '../data/agronesiaData';
import { EditorialPhoto } from '../components/MediaVisuals';

interface ApproachPageProps {
  onNavigate: (route: PageRoute, hash?: string, query?: string) => void;
}

const STEP_ICONS = [Compass, Wrench, Link2, Sprout];
const STEP_SURFACES = ['#b2cee7', '#e6ecd5', '#fceace', '#ffffff'];

export const ApproachPage: React.FC<ApproachPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#f1efdf]">
      {/* Page Hero */}
      <section className="bg-[#07503f] text-white on-dark py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#e8fe85] mb-4">
            Our Approach
          </p>
          <h1 className="font-editorial font-light text-[44px] sm:text-[62px] leading-[1.04] tracking-[-0.014em] text-white text-balance max-w-[16ch]">
            How We Work
          </h1>
          <p className="mt-5 text-[18px] leading-[1.58] text-white/85 max-w-[58ch]">
            We approach agricultural opportunities by understanding the field,
            developing practical solutions, connecting the supply chain, and
            building long-term partnerships.
          </p>
        </div>
      </section>

      {/* 4-Step Horizontal on Desktop / Vertical on Mobile */}
      <section className="py-16 sm:py-24 border-b border-[#c3cda7]/50">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {APPROACH_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[idx];
              return (
                <article
                  key={step.number}
                  style={{ backgroundColor: STEP_SURFACES[idx] }}
                  className="rounded-[20px] p-7 flex flex-col justify-between gap-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-11 h-11 rounded-full bg-[#07503f] text-white inline-flex items-center justify-center">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </span>
                    <span className="font-editorial text-[34px] leading-none text-[#07503f] tabular-nums">
                      {step.number}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h2 className="font-editorial font-medium text-[28px] leading-[1.15] text-[#212529]">
                      {step.title}
                    </h2>
                    <p className="text-[15px] leading-[1.62] text-[#353535]">
                      {step.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Field-to-Market Context */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <EditorialPhoto
              src="/images/agronesia/agronesia-export-logistics.png"
              alt="Refrigerated container loading connecting field produce to regional markets"
              aspectClass="aspect-[16/10]"
              className="rounded-[20px]"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-editorial font-light text-[36px] sm:text-[46px] leading-[1.08] text-[#212529]">
              Connecting Field Realities with Market Standards
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-[1.64] text-[#353535] max-w-[54ch]">
              Across trading, nursery media, production machinery, and
              protected agriculture, our methodology stays grounded in real
              operating environments rather than abstract theory. Every business
              relationship begins with clarity on specifications, roles, and
              practical execution.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center gap-2 rounded-full bg-[#07503f] text-white px-6 py-3 text-[14px] font-semibold hover:bg-[#123b65] transition-colors"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 rounded-full border border-[#353535] text-[#212529] px-6 py-3 text-[14px] font-medium hover:bg-white transition-colors"
              >
                <span>Start a Conversation</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
