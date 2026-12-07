import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../data/agronesiaData';
import { EditorialPhoto } from '../components/MediaVisuals';

interface AboutPageProps {
  onNavigate: (route: PageRoute, hash?: string, query?: string) => void;
}

const MISSION_ITEMS = [
  'Develop and trade agricultural products that respond to market needs and quality requirements.',
  'Create practical products and technologies that improve agricultural production processes.',
  'Build reliable partnerships with farmers, suppliers, businesses, and other agricultural stakeholders.',
  'Strengthen agricultural value chains through product development, production services, and market connectivity.',
  'Improve business operations through innovation, collaboration, and responsible growth.',
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const [profileLang, setProfileLang] = useState<'en' | 'id'>('en');

  return (
    <div className="bg-[#f1efdf]">
      {/* Page Hero */}
      <section className="bg-[#07503f] text-white on-dark py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#e8fe85] mb-4">
            About Us
          </p>
          <h1 className="font-editorial font-light text-[44px] sm:text-[62px] leading-[1.04] tracking-[-0.014em] text-white text-balance max-w-[16ch]">
            About Agronesia
          </h1>
          <p className="mt-5 text-[18px] sm:text-[20px] leading-[1.55] text-white/85 max-w-[54ch]">
            A business built around the connections that move agriculture
            forward.
          </p>
        </div>
      </section>

      {/* Company Profile (EN / ID ready copy from Deck 5.2 & 5.3) */}
      <section className="py-16 sm:py-24 border-b border-[#c3cda7]/50">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-[20px] p-8 flex flex-col items-start gap-6">
              <img
                src="/images/agronesia/agronesia-logo.png"
                alt="Agronesia Multi Trading official logo"
                className="h-20 w-auto object-contain"
              />
              <div className="space-y-1.5 text-[14px] text-[#353535]">
                <p className="font-semibold text-[#123b65]">
                  Agronesia Multi Trading
                </p>
                <p>
                  Integrated Agribusiness · Agricultural Technology ·
                  Agricultural Trading
                </p>
                <p className="text-[#6d6d6d]">
                  The Miles, Mijen, Semarang, Indonesia
                </p>
                <p>
                  <a
                    href="mailto:agronesiamultitrading@gmail.com"
                    className="text-[#07503f] hover:text-[#123b65] underline"
                  >
                    agronesiamultitrading@gmail.com
                  </a>
                </p>
              </div>
            </div>

            <EditorialPhoto
              src="/images/agronesia/agronesia-plantation.jpg"
              alt="Agronesia field team collaborating with highland cabbage growers"
              aspectClass="aspect-[4/3]"
              className="rounded-[20px]"
            />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-editorial font-light text-[36px] sm:text-[44px] leading-[1.08] text-[#212529]">
                Company Profile
              </h2>

              <div
                className="inline-flex items-center p-1 bg-white rounded-full border border-[#c3cda7]"
                role="group"
                aria-label="Company profile language"
              >
                <button
                  type="button"
                  onClick={() => setProfileLang('en')}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    profileLang === 'en'
                      ? 'bg-[#07503f] text-white'
                      : 'text-[#353535] hover:text-[#212529]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setProfileLang('id')}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    profileLang === 'id'
                      ? 'bg-[#07503f] text-white'
                      : 'text-[#353535] hover:text-[#212529]'
                  }`}
                >
                  Bahasa Indonesia
                </button>
              </div>
            </div>

            {profileLang === 'en' ? (
              <div className="space-y-5 text-[17px] leading-[1.68] text-[#353535] max-w-[60ch]">
                <p>
                  Agronesia Multi Trading is an agribusiness company focused on
                  agricultural trade, product development, and the advancement
                  of agricultural production systems.
                </p>
                <p>
                  We see agriculture as more than the process of growing and
                  harvesting crops. It is a connected business ecosystem
                  involving production, technology, product quality,
                  distribution, and market access.
                </p>
                <p>
                  Our business activities span agricultural commodities, growing
                  media, nursery solutions, and the development of agricultural
                  technologies. Through these activities, we work to connect
                  practical farming needs with products and solutions that
                  create value across the agricultural supply chain.
                </p>
                <p>
                  Based in Indonesia, Agronesia continues to develop its
                  business through partnerships with farmers, suppliers,
                  businesses, and other stakeholders in the agricultural sector.
                </p>
              </div>
            ) : (
              <div className="space-y-5 text-[17px] leading-[1.68] text-[#353535] max-w-[60ch]">
                <p>
                  Agronesia Multi Trading merupakan perusahaan yang bergerak di
                  bidang agribisnis dengan fokus pada perdagangan hasil
                  pertanian, pengembangan produk, dan penguatan sistem produksi
                  pertanian.
                </p>
                <p>
                  Bagi kami, pertanian tidak berhenti pada kegiatan menanam dan
                  memanen. Di dalamnya terdapat rangkaian proses yang saling
                  berkaitan, mulai dari produksi, teknologi, kualitas produk,
                  distribusi, hingga akses pasar.
                </p>
                <p>
                  Kegiatan usaha Agronesia mencakup perdagangan komoditas
                  pertanian, pengembangan media tanam, solusi persemaian, serta
                  pengembangan teknologi pertanian. Melalui bidang-bidang
                  tersebut, kami berupaya menghubungkan kebutuhan praktis di
                  lapangan dengan produk dan solusi yang memberikan nilai tambah
                  bagi rantai usaha pertanian.
                </p>
                <p>
                  Berbasis di Indonesia, Agronesia terus mengembangkan usahanya
                  melalui kerja sama dengan petani, pemasok, pelaku usaha, dan
                  berbagai pihak di sektor pertanian.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 sm:py-24 border-b border-[#c3cda7]/50">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-editorial font-light text-[38px] sm:text-[48px] leading-[1.06] text-[#212529]">
              Our Story
            </h2>
            <div className="space-y-4 text-[17px] leading-[1.66] text-[#353535] max-w-[58ch]">
              <p>
                Agronesia was shaped by an understanding that agriculture is a
                chain of connected activities. Product quality depends on what
                happens in the field. Production efficiency depends on the
                methods and tools being used. Market opportunities depend on how
                well products are prepared and connected to buyers.
              </p>
              <p>
                This perspective guides the way we develop our business.
                Agricultural trading, product development, farming services, and
                technology are not separate interests to us. They are connected
                parts of the same agricultural value chain.
              </p>
              <p>
                As the business grows, we continue to improve our products,
                strengthen partnerships, and explore opportunities that can
                bring practical value to the agricultural industry.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialPhoto
              src="/images/agronesia/agronesia-packing-facility.png"
              alt="Inspection and post-harvest handling of fresh agricultural produce in crates"
              aspectClass="aspect-[16/10]"
              className="rounded-[20px]"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission — Quilted Editorial Cards */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-[640px] space-y-3">
            <h2 className="font-editorial font-light text-[38px] sm:text-[48px] leading-[1.06] text-[#212529]">
              Vision &amp; Mission
            </h2>
            <p className="text-[14px] text-[#6d6d6d]">
              Company direction guiding our work across agricultural trade,
              products, services, and technology.
            </p>
          </div>

          <div className="bg-[#b2cee7] rounded-[20px] p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#123b65] mb-3">
              Vision
            </p>
            <p className="font-editorial font-normal text-[28px] sm:text-[36px] leading-[1.22] text-[#212529] max-w-[44ch]">
              To become a trusted and integrated agribusiness company that
              connects agricultural production, technology, and markets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MISSION_ITEMS.map((mission, idx) => {
              const surfaces = ['#e6ecd5', '#fceace', '#ffffff'];
              const bg = surfaces[idx % surfaces.length];
              return (
                <div
                  key={idx}
                  style={{ backgroundColor: bg }}
                  className="rounded-[20px] p-[30px] flex flex-col justify-between gap-5"
                >
                  <span className="text-xs font-semibold tracking-[0.08em] text-[#07503f] tabular-nums">
                    0{idx + 1}
                  </span>
                  <p className="text-[16px] leading-[1.6] text-[#212529]">
                    {mission}
                  </p>
                </div>
              );
            })}

            <div className="bg-[#07503f] text-white on-dark rounded-[20px] p-[30px] flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.08em] text-[#e8fe85] mb-2">
                  Partnerships
                </p>
                <p className="font-editorial text-[26px] leading-[1.2] text-white">
                  Interested in collaborating across Indonesia or regional
                  markets?
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/contact', undefined, '?category=Partnership')}
                className="self-start inline-flex items-center gap-2 rounded-full bg-white text-[#212529] px-6 py-2.5 text-[14px] font-medium hover:bg-[#e8fe85] transition-colors"
              >
                <span>Get to Know Us</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
