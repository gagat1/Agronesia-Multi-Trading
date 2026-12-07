import React from 'react';
import { ArrowRight, Compass, Link2, Sprout, Wrench } from 'lucide-react';
import { APPROACH_STEPS, PageRoute } from '../data/agronesiaData';
import { EditorialPhoto } from '../components/MediaVisuals';

interface ApproachPageProps {
  onNavigate: (route: PageRoute, hash?: string, query?: string) => void;
}

const STEP_ICONS = [Compass, Wrench, Link2, Sprout];

export const ApproachPage: React.FC<ApproachPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#FFFFFF]">
      <section className="bg-[#123B65] text-white on-dark py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#DCEBE4] mb-4">
            Our Approach
          </p>
          <h1 className="text-[36px] sm:text-[52px] font-bold leading-[1.08] tracking-[-0.025em] text-white text-balance max-w-[16ch]">
            How We Work
          </h1>
          <p className="mt-5 text-[17px] sm:text-[18px] leading-[1.62] text-[#EAF1F7]/90 max-w-[58ch]">
            We approach agricultural opportunities by understanding the field,
            developing practical solutions, connecting the supply chain, and
            building long-term partnerships.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 border-b border-[#123B65]/10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {APPROACH_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[idx];
              const cardBg =
                idx === 1
                  ? 'bg-[#DCEBE4] border-[#237A55]/20'
                  : idx === 2
                    ? 'bg-[#EAF1F7] border-[#123B65]/15'
                    : 'bg-[#FFFFFF] border-[#123B65]/12';
              return (
                <article
                  key={step.number}
                  className={`${cardBg} border shadow-xs rounded-2xl p-7 flex flex-col justify-between gap-8`}
                >
                  <div className="flex items-center justify-between">
                    <span className="w-11 h-11 rounded-lg bg-[#123B65] text-white inline-flex items-center justify-center">
                      <Icon className="w-5 h-5" strokeWidth={1.8} />
                    </span>
                    <span className="text-[26px] font-bold leading-none text-[#237A55] tabular-nums">
                      {step.number}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h2 className="text-[20px] font-bold leading-[1.25] text-[#123B65]">
                      {step.title}
                    </h2>
                    <p className="text-[15px] leading-[1.62] text-[#263746]">
                      {step.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <EditorialPhoto
              src="/images/agronesia/agronesia-export-logistics.png"
              alt="Refrigerated container loading connecting field produce to regional markets"
              aspectClass="aspect-[16/10]"
              className="rounded-2xl border border-[#123B65]/12 shadow-xs"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#237A55]">
              Grounded Execution
            </p>
            <h2 className="text-[30px] sm:text-[38px] font-bold leading-[1.12] tracking-[-0.02em] text-[#123B65]">
              Connecting Field Realities with Market Standards
            </h2>
            <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#263746] max-w-[54ch]">
              Across nursery operations, contract farming, commodity trading,
              post-harvest development, and R&amp;D, our methodology stays
              grounded in real operating environments rather than abstract
              theory. Every business relationship begins with clarity on
              specifications, roles, and practical execution.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#123B65] text-white px-6 py-3 text-[14px] font-semibold shadow-xs hover:bg-[#237A55] transition-colors"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 rounded-lg border border-[#123B65]/25 text-[#123B65] px-6 py-3 text-[14px] font-semibold hover:bg-[#EAF1F7] transition-colors"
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
