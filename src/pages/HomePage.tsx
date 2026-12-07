import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  Compass,
  Link2,
  Sprout,
  Wrench,
} from 'lucide-react';
import {
  APPROACH_STEPS,
  DOCUMENTED_PROJECTS,
  PageRoute,
  SERVICE_PILLARS,
} from '../data/agronesiaData';
import { AgTechSchematic, EditorialPhoto } from '../components/MediaVisuals';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string, query?: string) => void;
}

const APPROACH_ICONS = [Compass, Wrench, Link2, Sprout];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const scrollToSnapshot = () => {
    const el = document.getElementById('company-snapshot');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const primaryRowServices = SERVICE_PILLARS.slice(0, 2);
  const secondaryRowServices = SERVICE_PILLARS.slice(2, 5);

  return (
    <div className="bg-[#FFFFFF]">
      {/* Hero Section */}
      <section className="relative min-h-[82vh] flex items-center justify-center overflow-hidden bg-[#263746] text-white on-dark">
        <img
          src="/assets/aistudio/background-agronesia_39b537cf.png"
          alt="Aerial view of Agronesia cultivated agricultural plantations and farm plots in Indonesia"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0, 0, 0, 0.38) 0%, rgba(0, 0, 0, 0.32) 50%, rgba(0, 0, 0, 0.48) 100%)',
          }}
        />

        <div className="relative z-10 max-w-[1000px] mx-auto px-5 sm:px-8 py-24 text-center flex flex-col items-center">
          <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#DCEBE4] mb-5">
            Integrated Agribusiness
          </p>

          <h1 className="text-[38px] sm:text-[52px] lg:text-[62px] font-bold leading-[1.08] tracking-[-0.025em] text-white text-balance max-w-[18ch]">
            Growing Agriculture, Connecting Opportunities.
          </h1>

          <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.65] text-[#EAF1F7] max-w-[56ch]">
            Agronesia Multi Trading connects agricultural production, product
            development, practical farming solutions, and market opportunities
            through an integrated approach to agribusiness.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#237A55] text-white px-7 py-3.5 text-[14px] font-semibold tracking-[0.01em] whitespace-nowrap shadow-xs transition-colors duration-150 hover:bg-[#1B6143]"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-white text-[#123B65] px-7 py-3.5 text-[14px] font-semibold tracking-[0.01em] whitespace-nowrap shadow-xs transition-colors duration-150 hover:bg-[#EAF1F7]"
            >
              Contact Our Team
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToSnapshot}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.02em] text-[#DCEBE4] hover:text-white transition-colors py-2 px-4 rounded-lg"
        >
          <span>Scroll to Explore</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
      </section>

      {/* Company Snapshot */}
      <section
        id="company-snapshot"
        className="bg-[#FFFFFF] py-20 sm:py-24 border-b border-[#123B65]/10"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#237A55]">
              Our Focus
            </p>
            <h2 className="text-[32px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.02em] text-[#123B65] text-balance">
              Agriculture, Connected.
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#263746] max-w-[54ch]">
              Agriculture is built through connected processes — from production
              and product quality to technology, distribution, and market access.
              Agronesia works across these areas to develop practical business
              activities and solutions for the agricultural sector.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#123B65] text-white px-6 py-3 text-[14px] font-semibold tracking-[0.01em] whitespace-nowrap shadow-xs transition-colors duration-150 hover:bg-[#237A55]"
              >
                <span>Discover Agronesia</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#EAF1F7] rounded-2xl p-4 sm:p-5 border border-[#123B65]/12 shadow-xs">
              <EditorialPhoto
                src="/images/agronesia/agronesia-packing-facility.png"
                alt="Fresh vegetables staged in crates for inspection outside cold storage at Agronesia partner facility"
                aspectClass="aspect-[16/10]"
                className="rounded-xl bg-white"
              />
              <div className="pt-4 px-1 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[13px] font-medium text-[#263746]">
                  Integrated Agribusiness · Semarang, Indonesia
                </p>
                <img
                  src="/images/agronesia/agronesia-logo.png"
                  alt="Agronesia Multi Trading official logo"
                  className="h-9 w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Five Main Services */}
      <section className="bg-[#FFFFFF] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-[660px] space-y-3">
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#237A55]">
                Core Capabilities
              </p>
              <h2 className="text-[34px] sm:text-[44px] font-bold leading-[1.12] tracking-[-0.02em] text-[#123B65] text-balance">
                Our Services
              </h2>
              <p className="text-[16px] sm:text-[17px] leading-[1.62] text-[#263746]">
                Our operations span five connected services designed to support
                nursery production, grower partnerships, commodity trading,
                post-harvest value creation, and agricultural innovation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="self-start md:self-auto inline-flex items-center gap-2 rounded-lg border border-[#123B65] text-[#123B65] px-5 py-2.5 text-[14px] font-semibold whitespace-nowrap transition-colors duration-150 hover:bg-[#123B65] hover:text-white"
            >
              <span>All Five Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {primaryRowServices.map((service) => {
              const isSoftGreen = service.cardSurface === '#dcebe4';
              return (
                <article
                  key={service.id}
                  style={{ backgroundColor: service.cardSurface }}
                  className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between border shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                    isSoftGreen ? 'border-[#237A55]/20' : 'border-[#123B65]/12'
                  }`}
                >
                  <div>
                    <div className="mb-6 rounded-xl overflow-hidden bg-white border border-[#123B65]/10">
                      <EditorialPhoto
                        src={service.image}
                        alt={service.imageAlt}
                        aspectClass="aspect-[16/10]"
                        imgClassName={
                          service.id === 'nursery-soilblock'
                            ? 'object-contain bg-white p-2'
                            : 'object-cover hover:scale-[1.03]'
                        }
                      />
                    </div>

                    <p
                      className={`text-[12px] font-semibold uppercase tracking-[0.08em] mb-2 ${
                        isSoftGreen ? 'text-[#123B65]' : 'text-[#237A55]'
                      }`}
                    >
                      {service.number} · {service.introLine}
                    </p>
                    <h3 className="text-[22px] sm:text-[26px] font-bold leading-[1.2] tracking-[-0.015em] text-[#123B65]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-[#263746] max-w-[52ch]">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#123B65]/10">
                    <button
                      type="button"
                      onClick={() => onNavigate('/services', `#${service.id}`)}
                      className={`inline-flex items-center gap-2 rounded-lg text-white px-5 py-2.5 text-[14px] font-semibold tracking-[0.01em] whitespace-nowrap transition-colors duration-150 ${
                        isSoftGreen
                          ? 'bg-[#123B65] hover:bg-[#237A55]'
                          : 'bg-[#237A55] hover:bg-[#1B6143]'
                      }`}
                    >
                      <span>{service.ctaHome}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {secondaryRowServices.map((service) => {
              const isSoftGreen = service.cardSurface === '#dcebe4';
              const isIceBlue = service.cardSurface === '#eaf1f7';
              return (
                <article
                  key={service.id}
                  style={{ backgroundColor: service.cardSurface }}
                  className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between border shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                    isSoftGreen
                      ? 'border-[#237A55]/20'
                      : isIceBlue
                        ? 'border-[#123B65]/15'
                        : 'border-[#123B65]/12'
                  }`}
                >
                  <div>
                    <div className="mb-6 rounded-xl overflow-hidden bg-white border border-[#123B65]/10">
                      {service.id === 'research-development' ? (
                        <div className="aspect-[16/10]">
                          <AgTechSchematic />
                        </div>
                      ) : (
                        <EditorialPhoto
                          src={service.image}
                          alt={service.imageAlt}
                          aspectClass="aspect-[16/10]"
                          imgClassName="object-cover hover:scale-[1.03]"
                        />
                      )}
                    </div>

                    <div
                      className={`flex flex-wrap items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] mb-2 ${
                        isSoftGreen ? 'text-[#123B65]' : 'text-[#237A55]'
                      }`}
                    >
                      <span className="tabular-nums">{service.number}</span>
                      {service.status && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#123B65]">
                            Status: In Development
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="text-[21px] sm:text-[23px] font-bold leading-[1.22] tracking-[-0.015em] text-[#123B65]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-[#263746]">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#123B65]/10">
                    <button
                      type="button"
                      onClick={() => onNavigate('/services', `#${service.id}`)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#123B65] text-white px-5 py-2.5 text-[14px] font-semibold tracking-[0.01em] whitespace-nowrap transition-colors duration-150 hover:bg-[#237A55]"
                    >
                      <span>{service.ctaHome}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Deep Blue Interstitial Banner — How We Work */}
      <section className="bg-[#123B65] text-white on-dark py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#DCEBE4]">
              Methodology
            </p>
            <h2 className="text-[32px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.02em] text-white text-balance">
              How We Work Across the Value Chain
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#EAF1F7]/90 max-w-[46ch]">
              We approach agricultural opportunities by understanding the field,
              developing practical solutions, connecting the supply chain, and
              building long-term partnerships.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/approach')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#237A55] text-white px-6 py-3 text-[14px] font-semibold tracking-[0.01em] whitespace-nowrap transition-colors duration-150 hover:bg-[#1B6143]"
              >
                <span>Our Approach</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {APPROACH_STEPS.map((step, index) => {
              const Icon = APPROACH_ICONS[index];
              return (
                <div
                  key={step.number}
                  className="bg-white/8 border border-white/15 rounded-2xl p-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-lg bg-[#237A55] text-white inline-flex items-center justify-center">
                      <Icon className="w-5 h-5" strokeWidth={1.8} />
                    </span>
                    <span className="text-xs font-bold tracking-[0.08em] text-[#DCEBE4] tabular-nums">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-[17px] font-bold text-white pt-1">
                    {step.title}
                  </h3>
                  <p className="text-[14px] leading-[1.65] text-[#EAF1F7]/85">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-[#FFFFFF] py-20 sm:py-24 border-b border-[#123B65]/10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-[600px] space-y-3">
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#237A55]">
                Product Lineup
              </p>
              <h2 className="text-[32px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.02em] text-[#123B65] text-balance">
                Products for Better Production
              </h2>
              <p className="text-[16px] sm:text-[17px] leading-[1.62] text-[#263746]">
                Explore products developed to support practical agricultural
                production and nursery operations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="self-start md:self-auto inline-flex items-center gap-2 rounded-lg border border-[#123B65] text-[#123B65] px-5 py-2.5 text-[14px] font-semibold whitespace-nowrap hover:bg-[#123B65] hover:text-white transition-colors"
            >
              <span>All Products</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-[#FFFFFF] border border-[#123B65]/12 shadow-xs rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div>
                <EditorialPhoto
                  src="/images/agronesia/soilblock-product.png"
                  alt="Soilblock compressed growing media tray by Agronesia Multi Trading"
                  aspectClass="aspect-[4/3]"
                  className="rounded-xl bg-[#EAF1F7]/40 border border-[#123B65]/10 mb-6"
                  imgClassName="object-contain p-2 bg-white"
                />
                <p className="text-xs font-semibold text-[#237A55] mb-1.5">
                  Growing Media · 3×3 cm &amp; 4×4 cm Focus
                </p>
                <h3 className="text-[22px] font-bold leading-[1.2] text-[#123B65]">
                  Soilblock Growing Media
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#263746]">
                  A compressed growing media format developed for seedling and
                  nursery applications.
                </p>
              </div>
              <div className="mt-7 pt-5 border-t border-[#123B65]/10">
                <button
                  type="button"
                  onClick={() => onNavigate('/products', '#soilblock')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#237A55] text-white px-5 py-2.5 text-[14px] font-semibold whitespace-nowrap hover:bg-[#1B6143] transition-colors"
                >
                  <span>View Product</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            <article className="bg-[#EAF1F7] border border-[#123B65]/15 shadow-xs rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div>
                <div className="aspect-[4/3] rounded-xl bg-white p-5 mb-6 flex flex-col justify-between border border-[#123B65]/12">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.06em] text-[#123B65]">
                    <span>Modular Press System</span>
                    <span className="tabular-nums text-[#237A55]">8.5 HP</span>
                  </div>
                  <div className="space-y-2 my-auto">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-[#EAF1F7] rounded-lg p-2.5 text-[#123B65] font-semibold">
                        01. Mixing
                      </div>
                      <div className="bg-[#EAF1F7] rounded-lg p-2.5 text-[#123B65] font-semibold">
                        02. Transfer
                      </div>
                      <div className="bg-[#DCEBE4] rounded-lg p-2.5 text-[#123B65] font-semibold">
                        03. Mould 3–6
                      </div>
                      <div className="bg-[#DCEBE4] rounded-lg p-2.5 text-[#123B65] font-semibold">
                        04. Output
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] font-medium text-[#263746]/80">
                    Three single-phase motors · Technical sheet on request
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#123B65] mb-1.5">
                  Equipment · Modular Configurations 3, 4, 5 &amp; 6
                </p>
                <h3 className="text-[22px] font-bold leading-[1.2] text-[#123B65]">
                  Soilblock Production Machine
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#263746]">
                  A modular moulding machine designed to support Soilblock
                  production processes.
                </p>
              </div>
              <div className="mt-7 pt-5 border-t border-[#123B65]/12">
                <button
                  type="button"
                  onClick={() => onNavigate('/products', '#machine')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#123B65] text-white px-5 py-2.5 text-[14px] font-semibold whitespace-nowrap hover:bg-[#237A55] transition-colors"
                >
                  <span>View Machine</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            <article className="bg-[#FFFFFF] border border-[#123B65]/12 shadow-xs rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div>
                <EditorialPhoto
                  src="/images/agronesia/agronesia-export-logistics.png"
                  alt="Refrigerated shipping containers and forklift loading fresh agricultural produce"
                  aspectClass="aspect-[4/3]"
                  className="rounded-xl mb-6 border border-[#123B65]/10"
                  imgClassName="object-cover hover:scale-[1.03]"
                />
                <p className="text-xs font-semibold text-[#237A55] mb-1.5">
                  Trading · Cabbage, Napa Cabbage, Asparagus
                </p>
                <h3 className="text-[22px] font-bold leading-[1.2] text-[#123B65]">
                  Fresh Agricultural Produce
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#263746]">
                  Selected horticultural commodities for trading and supply
                  partnerships.
                </p>
              </div>
              <div className="mt-7 pt-5 border-t border-[#123B65]/10">
                <button
                  type="button"
                  onClick={() => onNavigate('/products', '#fresh-produce')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#123B65] text-white px-5 py-2.5 text-[14px] font-semibold whitespace-nowrap hover:bg-[#237A55] transition-colors"
                >
                  <span>Product Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Selected Projects */}
      <section className="bg-[#FFFFFF] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-[640px] space-y-3">
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#237A55]">
                Portfolio &amp; Field Documentation
              </p>
              <h2 className="text-[32px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.02em] text-[#123B65] text-balance">
                Work in Progress. Solutions in Practice.
              </h2>
              <p className="text-[16px] sm:text-[17px] leading-[1.62] text-[#263746]">
                A selection of activities and projects that reflect our work
                across agricultural production, products, and technology.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="self-start md:self-auto inline-flex items-center gap-2 rounded-lg border border-[#123B65] text-[#123B65] px-5 py-2.5 text-[14px] font-semibold whitespace-nowrap hover:bg-[#123B65] hover:text-white transition-colors"
            >
              <span>View Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DOCUMENTED_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="bg-[#FFFFFF] rounded-2xl p-6 flex flex-col justify-between border border-[#123B65]/12 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <EditorialPhoto
                    src={project.image}
                    alt={project.imageAlt}
                    aspectClass="aspect-[4/3]"
                    className="rounded-xl mb-5 bg-[#EAF1F7]/40 border border-[#123B65]/10"
                    imgClassName={
                      project.category === 'Soilblock'
                        ? 'object-contain bg-white p-2'
                        : 'object-cover hover:scale-[1.03]'
                    }
                  />
                  <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#263746]/80 mb-2">
                    <span className="font-semibold text-[#237A55]">
                      {project.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>
                  <h3 className="text-[20px] font-bold leading-[1.25] text-[#123B65]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.65] text-[#263746]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#123B65]/10">
                  <button
                    type="button"
                    onClick={() => onNavigate('/projects')}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#237A55] hover:text-[#123B65] transition-colors"
                  >
                    <span>Read Project Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#FFFFFF] pb-20 sm:pb-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="bg-[#DCEBE4] border border-[#237A55]/20 rounded-2xl px-6 py-12 sm:px-14 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-[620px] space-y-3">
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#123B65]">
                Work With Us
              </p>
              <h2 className="text-[30px] sm:text-[38px] font-bold leading-[1.14] tracking-[-0.02em] text-[#123B65] text-balance">
                Let&apos;s Build Better Agricultural Connections.
              </h2>
              <p className="text-[16px] sm:text-[17px] leading-[1.62] text-[#263746]">
                Have a product requirement, project idea, or business
                opportunity? Get in touch with our team to discuss how we can
                work together.
              </p>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#123B65] text-white px-7 py-3.5 text-[15px] font-semibold tracking-[0.01em] whitespace-nowrap shadow-xs transition-colors duration-150 hover:bg-[#237A55]"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
