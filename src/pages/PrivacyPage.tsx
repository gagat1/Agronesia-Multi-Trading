import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { PageRoute } from '../data/agronesiaData';

interface PrivacyPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#FFFFFF]">
      <section className="bg-[#123B65] text-white on-dark py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#DCEBE4] mb-3">
            Legal &amp; Governance
          </p>
          <h1 className="text-[36px] sm:text-[48px] font-bold leading-[1.08] tracking-[-0.025em] text-white">
            Privacy Policy &amp; Information Governance
          </h1>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[820px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="bg-[#FFFFFF] border border-[#123B65]/12 shadow-xs rounded-2xl p-7 sm:p-10 space-y-5 text-[15px] sm:text-[16px] leading-[1.7] text-[#263746]">
            <h2 className="text-[24px] font-bold text-[#123B65]">
              Business Inquiry Data Handling
            </h2>
            <p>
              When you submit a business inquiry on the Agronesia Multi Trading
              website, we collect only the details you provide: your full name,
              email address, WhatsApp or phone number, selected inquiry
              category, and message.
            </p>
            <p>
              This information is used solely to review and respond to your
              product, trading, project, or partnership inquiry. We do not sell,
              rent, or distribute your contact information to unrelated third
              parties.
            </p>

            <div id="terms" className="pt-6 border-t border-[#123B65]/12 space-y-4">
              <h2 className="text-[24px] font-bold text-[#123B65]">
                Product &amp; Project Information Notice
              </h2>
              <p>
                Technical specifications, product dimensions, supply
                availability, and items marked as &ldquo;In Development&rdquo;
                are provided for initial business discussion. Final commercial
                specifications, tolerances, and supply terms are confirmed in
                writing prior to order execution.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#123B65] text-white px-6 py-3 text-[14px] font-semibold shadow-xs hover:bg-[#237A55] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Contact</span>
          </button>
        </div>
      </section>
    </div>
  );
};
