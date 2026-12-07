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
    <div>
      {/* 4.2 Full-Bleed Pastoral Hero */}
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-[#07503f] text-white on-dark">
        <img
          src="/images/agronesia/agronesia-plantation.jpg"
          alt="Agronesia highland vegetable plantation and field cultivation in Indonesia"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(7, 80, 63, 0.68) 0%, rgba(7, 80, 63, 0.56) 48%, rgba(7, 45, 36, 0.84) 100%)',
          }}
        />

        <div className="relative z-10 max-w-[1000px] mx-auto px-5 sm:px-8 py-20 text-center flex flex-col items-center">
          <p className="text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.14em] text-[#e8fe85] mb-5">
            Integrated Agribusiness
          </p>

          <h1 className="font-editorial font-light text-[44px] sm:text-[64px] lg:text-[76px] leading-[1.02] tracking-[-0.015em] text-white text-balance max-w-[16ch]">
            Growing Agriculture, Connecting Opportunities.
          </h1>

          <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.6] text-white/90 max-w-[56ch]">
            Agronesia Multi Trading connects agricultural production, product
            development, practical farming solutions, and market opportunities
            through an integrated approach to agribusiness.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#07503f] border border-white/25 text-white px-7 py-3.5 text-[14px] font-semibold tracking-[0.025em] whitespace-nowrap transition-colors duration-150 hover:bg-[#e8fe85] hover:text-[#212529] hover:border-[#e8fe85]"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-white/10 backdrop-blur-xs border border-white text-white px-7 py-3.5 text-[14px] font-medium tracking-[0.025em] whitespace-nowrap transition-colors duration-150 hover:bg-white hover:text-[#212529]"
            >
              Contact Our Team
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToSnapshot}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.03em] text-white/85 hover:text-[#e8fe85] transition-colors py-2 px-4 rounded-full"
        >
          <span>Scroll to Explore</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
      </section>

      {/* 4.3 Company Snapshot on Bone Canvas */}
      <section
        id="company-snapshot"
        className="bg-[#f1efdf] py-20 sm:py-24 border-b border-[#c3cda7]/50"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-editorial font-light text-[40px] sm:text-[52px] leading-[1.06] tracking-[-0.012em] text-[#212529] text-balance">
              Agriculture, Connected.
            </h2>
            <p className="text-[17px] leading-[1.6] text-[#353535] max-w-[54ch]">
              Agriculture is built through connected processes — from production
              and product quality to technology, distribution, and market access.
              Agronesia works across these areas to develop practical business
              activities and solutions for the agricultural sector.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2 rounded-full border border-[#353535] text-[#212529] px-6 py-3 text-[14px] font-medium tracking-[0.02em] whitespace-nowrap transition-colors duration-150 hover:bg-[#07503f] hover:text-white hover:border-[#07503f]"
              >
                <span>Discover Agronesia</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white rounded-[20px] p-4 sm:p-5">
              <EditorialPhoto
                src="/images/agronesia/agronesia-packing-facility.png"
                alt="Fresh vegetables staged in crates for inspection outside cold storage at Agronesia partner facility"
                aspectClass="aspect-[16/10]"
                className="rounded-[14px]"
              />
              <div className="pt-4 px-1 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[13px] text-[#353535]">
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

      {/* Our Five Main Services — Asymmetric Bento / Quilted Pastel Grid */}
      <section className="bg-[#f1efdf] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-[660px] space-y-4">
              <h2 className="font-editorial font-light text-[42px] sm:text-[54px] leading-[1.06] tracking-[-0.012em] text-[#212529] text-balance">
                Our Services
              </h2>
              <p className="text-[17px] leading-[1.58] text-[#353535]">
                Our operations span five connected services designed to support
                nursery production, grower partnerships, commodity trading,
                post-harvest value creation, and agricultural innovation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="self-start md:self-auto inline-flex items-center gap-2 rounded-full border border-[#353535] text-[#212529] px-6 py-2.5 text-[14px] font-medium whitespace-nowrap transition-colors duration-150 hover:bg-[#07503f] hover:text-white hover:border-[#07503f]"
            >
              <span>All Five Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Top Row: 2 Feature Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {primaryRowServices.map((service) => (
              <article
                key={service.id}
                style={{ backgroundColor: service.cardSurface }}
                className="rounded-[20px] p-[28px] sm:p-[32px] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="mb-6 rounded-[14px] overflow-hidden bg-white">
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

                  <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#07503f] mb-2">
                    {service.number} · {service.introLine}
                  </p>
                  <h3 className="font-editorial font-medium text-[30px] sm:text-[34px] leading-[1.12] tracking-[-0.012em] text-[#212529]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[#353535] max-w-[52ch]">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#212529]/10">
                  <button
                    type="button"
                    onClick={() => onNavigate('/services', `#${service.id}`)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#07503f] text-white px-6 py-2.5 text-[14px] font-medium tracking-[0.02em] whitespace-nowrap transition-colors duration-150 hover:bg-[#123b65]"
                  >
                    <span>{service.ctaHome}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Row: 3 Services (Trading, Frozen [In Development], R&D) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {secondaryRowServices.map((service) => (
              <article
                key={service.id}
                style={{ backgroundColor: service.cardSurface }}
                className="rounded-[20px] p-[28px] sm:p-[30px] flex flex-col justify-between border border-[#c3cda7]/40 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="mb-6 rounded-[14px] overflow-hidden bg-white">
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

                  <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium uppercase tracking-[0.06em] text-[#07503f] mb-2">
                    <span className="tabular-nums">{service.number}</span>
                    {service.status && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#123b65] font-semibold">
                          Status: In Development
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="font-editorial font-medium text-[28px] sm:text-[30px] leading-[1.14] tracking-[-0.012em] text-[#212529]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[#353535]">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#212529]/10">
                  <button
                    type="button"
                    onClick={() => onNavigate('/services', `#${service.id}`)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#07503f] text-white px-5 py-2.5 text-[14px] font-medium tracking-[0.02em] whitespace-nowrap transition-colors duration-150 hover:bg-[#123b65]"
                  >
                    <span>{service.ctaHome}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Forest Interstitial Banner — How We Work */}
      <section className="bg-[#07503f] text-white on-dark py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-editorial font-light text-[42px] sm:text-[50px] leading-[1.06] tracking-[-0.012em] text-white text-balance">
              How We Work Across the Value Chain
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-[1.6] text-white/85 max-w-[46ch]">
              We approach agricultural opportunities by understanding the field,
              developing practical solutions, connecting the supply chain, and
              building long-term partnerships.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/approach')}
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#212529] px-6 py-3 text-[14px] font-medium tracking-[0.02em] whitespace-nowrap transition-colors duration-150 hover:bg-[#e8fe85]"
              >
                <span>Our Approach</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-7">
            {APPROACH_STEPS.map((step, index) => {
              const Icon = APPROACH_ICONS[index];
              return (
                <div
                  key={step.number}
                  className="bg-white/8 border border-white/15 rounded-[20px] p-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-full bg-white text-[#07503f] inline-flex items-center justify-center">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </span>
                    <span className="text-xs font-medium tracking-[0.08em] text-[#e8fe85] tabular-nums">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-[17px] font-semibold text-white pt-1">
                    {step.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-white/80">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4.5 Featured Products */}
      <section className="bg-[#f1efdf] py-20 sm:py-24 border-b border-[#c3cda7]/50">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-[600px] space-y-3">
              <h2 className="font-editorial font-light text-[42px] sm:text-[52px] leading-[1.06] tracking-[-0.012em] text-[#212529] text-balance">
                Products for Better Production
              </h2>
              <p className="text-[17px] leading-[1.58] text-[#353535]">
                Explore products developed to support practical agricultural
                production and nursery operations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="self-start md:self-auto inline-flex items-center gap-2 rounded-full border border-[#353535] text-[#212529] px-6 py-2.5 text-[14px] font-medium whitespace-nowrap transition-colors duration-150 hover:bg-[#07503f] hover:text-white hover:border-[#07503f]"
            >
              <span>All Products</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Soilblock Growing Media */}
            <article className="bg-[#e6ecd5] rounded-[20px] p-[30px] flex flex-col justify-between">
              <div>
                <EditorialPhoto
                  src="/images/agronesia/soilblock-product.png"
                  alt="Soilblock compressed growing media tray by Agronesia Multi Trading"
                  aspectClass="aspect-[4/3]"
                  className="rounded-[14px] bg-white mb-6"
                  imgClassName="object-contain p-2"
                />
                <p className="text-xs text-[#353535] mb-1.5">
                  Growing Media · 3×3 cm &amp; 4×4 cm Focus
                </p>
                <h3 className="font-editorial font-medium text-[28px] leading-[1.15] text-[#212529]">
                  Soilblock Growing Media
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#353535]">
                  A compressed growing media format developed for seedling and
                  nursery applications.
                </p>
              </div>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigate('/products', '#soilblock')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#07503f] text-white px-5 py-2.5 text-[14px] font-medium whitespace-nowrap hover:bg-[#123b65] transition-colors"
                >
                  <span>View Product</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            {/* Card 2: Soilblock Production Machine */}
            <article className="bg-[#b2cee7] rounded-[20px] p-[30px] flex flex-col justify-between">
              <div>
                <div className="aspect-[4/3] rounded-[14px] bg-white p-5 mb-6 flex flex-col justify-between border border-[#123b65]/10">
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.05em] text-[#123b65]">
                    <span>Modular Press System</span>
                    <span className="tabular-nums">8.5 HP</span>
                  </div>
                  <div className="space-y-2 my-auto">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-[#f1efdf] rounded-[10px] p-2.5 text-[#212529] font-medium">
                        01. Mixing
                      </div>
                      <div className="bg-[#f1efdf] rounded-[10px] p-2.5 text-[#212529] font-medium">
                        02. Transfer
                      </div>
                      <div className="bg-[#e6ecd5] rounded-[10px] p-2.5 text-[#212529] font-medium">
                        03. Mould 3–6
                      </div>
                      <div className="bg-[#fceace] rounded-[10px] p-2.5 text-[#212529] font-medium">
                        04. Output
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-[#6d6d6d]">
                    Three single-phase motors · Technical sheet on request
                  </p>
                </div>
                <p className="text-xs text-[#353535] mb-1.5">
                  Equipment · Modular Configurations 3, 4, 5 &amp; 6
                </p>
                <h3 className="font-editorial font-medium text-[28px] leading-[1.15] text-[#212529]">
                  Soilblock Production Machine
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#353535]">
                  A modular moulding machine designed to support Soilblock
                  production processes.
                </p>
              </div>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigate('/products', '#machine')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#07503f] text-white px-5 py-2.5 text-[14px] font-medium whitespace-nowrap hover:bg-[#123b65] transition-colors"
                >
                  <span>View Machine</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            {/* Card 3: Fresh Agricultural Produce */}
            <article className="bg-[#fceace] rounded-[20px] p-[30px] flex flex-col justify-between">
              <div>
                <EditorialPhoto
                  src="/images/agronesia/agronesia-export-logistics.png"
                  alt="Refrigerated shipping containers and forklift loading fresh agricultural produce"
                  aspectClass="aspect-[4/3]"
                  className="rounded-[14px] mb-6"
                  imgClassName="object-cover hover:scale-[1.03]"
                />
                <p className="text-xs text-[#353535] mb-1.5">
                  Trading · Cabbage, Napa Cabbage, Asparagus
                </p>
                <h3 className="font-editorial font-medium text-[28px] leading-[1.15] text-[#212529]">
                  Fresh Agricultural Produce
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#353535]">
                  Selected horticultural commodities for trading and supply
                  partnerships.
                </p>
              </div>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigate('/products', '#fresh-produce')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#07503f] text-white px-5 py-2.5 text-[14px] font-medium whitespace-nowrap hover:bg-[#123b65] transition-colors"
                >
                  <span>Product Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4.6 Selected Projects */}
      <section className="bg-[#f1efdf] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-[640px] space-y-3">
              <h2 className="font-editorial font-light text-[42px] sm:text-[52px] leading-[1.06] tracking-[-0.012em] text-[#212529] text-balance">
                Work in Progress. Solutions in Practice.
              </h2>
              <p className="text-[17px] leading-[1.58] text-[#353535]">
                A selection of activities and projects that reflect our work
                across agricultural production, products, and technology.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="self-start md:self-auto inline-flex items-center gap-2 rounded-full border border-[#353535] text-[#212529] px-6 py-2.5 text-[14px] font-medium whitespace-nowrap hover:bg-[#07503f] hover:text-white hover:border-[#07503f] transition-colors"
            >
              <span>View Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DOCUMENTED_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="bg-white rounded-[20px] p-6 flex flex-col justify-between border border-[#c3cda7]/50"
              >
                <div>
                  <EditorialPhoto
                    src={project.image}
                    alt={project.imageAlt}
                    aspectClass="aspect-[4/3]"
                    className="rounded-[14px] mb-5 bg-[#f1efdf]"
                    imgClassName={
                      project.category === 'Soilblock'
                        ? 'object-contain bg-white p-2'
                        : 'object-cover hover:scale-[1.03]'
                    }
                  />
                  <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#6d6d6d] mb-2">
                    <span className="font-medium text-[#07503f]">
                      {project.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>
                  <h3 className="font-editorial font-medium text-[26px] leading-[1.15] text-[#212529]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.6] text-[#353535]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#efefef]">
                  <button
                    type="button"
                    onClick={() => onNavigate('/projects')}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#07503f] hover:text-[#123b65] transition-colors"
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

      {/* 4.7 Closing CTA */}
      <section className="bg-[#f1efdf] pb-20 sm:pb-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="bg-[#e6ecd5] rounded-[24px] px-6 py-12 sm:px-14 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-[620px] space-y-4">
              <h2 className="font-editorial font-light text-[38px] sm:text-[48px] leading-[1.06] tracking-[-0.012em] text-[#212529] text-balance">
                Let&apos;s Build Better Agricultural Connections.
              </h2>
              <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[#353535]">
                Have a product requirement, project idea, or business
                opportunity? Get in touch with our team to discuss how we can
                work together.
              </p>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#07503f] text-white px-8 py-4 text-[15px] font-semibold tracking-[0.02em] whitespace-nowrap transition-colors duration-150 hover:bg-[#123b65]"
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
