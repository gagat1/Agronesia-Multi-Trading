import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../data/agronesiaData';
import {
  EditorialPhoto,
  SoilblockMachineSchematic,
} from '../components/MediaVisuals';

interface ProductsPageProps {
  onNavigate: (route: PageRoute, hash?: string, query?: string) => void;
}

type ProductFilter = 'all' | 'soilblock' | 'machine' | 'fresh' | 'frozen';

const SOILBLOCK_SPECS = [
  {
    field: 'Product sizes',
    detail:
      'Commercial focus: 3 × 3 cm and 4 × 4 cm. Exact dimensions and tolerance confirmed prior to order dispatch.',
  },
  {
    field: 'Composition',
    detail:
      '[Approved growing media composition — confirmed per specification sheet]',
  },
  {
    field: 'Packaging',
    detail:
      '[Blocks per tray / tray dimensions / packaging format — confirmed upon inquiry]',
  },
  {
    field: 'Application',
    detail:
      'Seedling and nursery applications; crop-specific suitability verified with technical team.',
  },
  {
    field: 'Availability',
    detail:
      '[Current stock status and production lead time — confirmed upon inquiry]',
  },
];

const MACHINE_SPECS = [
  {
    field: 'Mould configuration',
    detail:
      'Modular configurations: 3, 4, 5, and 6 (technical sheet clarifies exact mould geometry per format).',
  },
  {
    field: 'Main process',
    detail: 'Mixing, conveyor transfer, pressing, and output conveyor.',
  },
  {
    field: 'Installed motor power',
    detail:
      'Technical record: 8.5 HP total across three single-phase motors (subject to final nameplate verification).',
  },
  {
    field: 'Production capacity',
    detail:
      'Verified output capacity provided with documented test method and sustained operating parameters upon technical inquiry.',
  },
  {
    field: 'Technical documents',
    detail:
      '[Approved brochure, operating video, and technical specification available upon request]',
  },
];

const FRESH_COMMODITIES = [
  {
    name: 'Cabbage (Kubis)',
    note: 'Fresh highland horticultural harvest, graded and packed in ventilated crates.',
  },
  {
    name: 'Napa Cabbage (Sawi Putih)',
    note: 'Selected leafy brassica sourced through grower supply partnerships.',
  },
  {
    name: 'Asparagus',
    note: 'Selected specialty produce subject to seasonal harvest confirmation.',
  },
];

export const ProductsPage: React.FC<ProductsPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<ProductFilter>('all');

  const showSection = (key: Exclude<ProductFilter, 'all'>) =>
    filter === 'all' || filter === key;

  return (
    <div className="bg-[#f1efdf]">
      {/* Page Hero */}
      <section className="bg-[#07503f] text-white on-dark py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#e8fe85] mb-4">
            Products &amp; Supply
          </p>
          <h1 className="font-editorial font-light text-[44px] sm:text-[62px] leading-[1.04] tracking-[-0.014em] text-white text-balance max-w-[18ch]">
            Products for Practical Production &amp; Trade.
          </h1>
          <p className="mt-5 text-[18px] leading-[1.58] text-white/85 max-w-[58ch]">
            Explore our compressed Soilblock growing media, modular Soilblock
            production machinery, fresh agricultural commodities, and products
            currently in development.
          </p>

          {/* Interactive Filter Controls */}
          <div
            className="mt-9 flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter product categories"
          >
            {(
              [
                { id: 'all', label: 'All Offerings' },
                { id: 'soilblock', label: 'Soilblock Media' },
                { id: 'machine', label: 'Production Machine' },
                { id: 'fresh', label: 'Fresh Produce' },
                { id: 'frozen', label: 'Frozen (In Development)' },
              ] as { id: ProductFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                  filter === tab.id
                    ? 'bg-[#e8fe85] text-[#212529]'
                    : 'bg-white/10 border border-white/25 text-white hover:bg-white/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-14">
        {/* 7.1 Soilblock Growing Media */}
        {showSection('soilblock') && (
          <section
            id="soilblock"
            className="bg-[#e6ecd5] rounded-[24px] p-7 sm:p-11 scroll-mt-24"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <div className="bg-white rounded-[18px] p-4">
                  <EditorialPhoto
                    src="/images/agronesia/soilblock-product.png"
                    alt="Compressed Soilblock growing media tray by Agronesia Multi Trading"
                    aspectClass="aspect-[4/5]"
                    imgClassName="object-contain bg-white"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#07503f] mb-2">
                    01 · Compressed Nursery Media
                  </p>
                  <h2 className="font-editorial font-light text-[38px] sm:text-[46px] leading-[1.06] text-[#212529]">
                    Soilblock Growing Media
                  </h2>
                  <p className="mt-3 text-[17px] font-medium text-[#212529]">
                    A compressed growing media solution for seedling and nursery
                    applications.
                  </p>
                </div>

                <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.64] text-[#353535] max-w-[60ch]">
                  <p>
                    Soilblock is developed as a structured growing media format
                    for seedling production. Its compact block form offers an
                    alternative to conventional polybag-based nursery practices
                    and supports more organized handling during the nursery
                    process.
                  </p>
                  <p>
                    The product is intended for growers, nurseries, seed
                    companies, and agricultural businesses seeking practical
                    options for seedling preparation.
                  </p>
                </div>

                {/* Spec Table */}
                <div className="bg-white rounded-[16px] overflow-hidden border border-[#c3cda7]/60">
                  <table className="w-full text-left border-collapse">
                    <tbody>
                      {SOILBLOCK_SPECS.map((row) => (
                        <tr
                          key={row.field}
                          className="border-b border-[#efefef] last:border-b-0"
                        >
                          <th className="py-3.5 px-4 sm:px-5 text-[13px] font-semibold text-[#212529] w-1/3 align-top">
                            {row.field}
                          </th>
                          <td className="py-3.5 px-4 sm:px-5 text-[14px] text-[#353535] leading-relaxed tabular-nums">
                            {row.detail}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        '/contact',
                        undefined,
                        '?category=Product&topic=Soilblock%20Growing%20Media',
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-[#07503f] text-white px-7 py-3 text-[14px] font-semibold tracking-[0.02em] whitespace-nowrap hover:bg-[#123b65] transition-colors"
                  >
                    <span>Request Product Information</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 7.2 Soilblock Production Machine */}
        {showSection('machine') && (
          <section
            id="machine"
            className="bg-[#b2cee7] rounded-[24px] p-7 sm:p-11 scroll-mt-24 space-y-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#123b65]">
                  02 · Nursery Manufacturing Equipment
                </p>
                <h2 className="font-editorial font-light text-[38px] sm:text-[46px] leading-[1.06] text-[#212529]">
                  Soilblock Production Machine
                </h2>
                <p className="text-[17px] font-medium text-[#212529]">
                  A modular production system for manufacturing compressed
                  Soilblock growing media.
                </p>
                <div className="space-y-3 text-[15px] leading-[1.64] text-[#353535]">
                  <p>
                    The Soilblock production machine is designed to support a
                    structured manufacturing process, from material mixing and
                    transfer to moulding and block output. Its modular moulding
                    configuration allows the production setup to be adjusted to
                    selected block formats.
                  </p>
                  <p>
                    The machine is developed around practical operating
                    requirements, with attention to process consistency, machine
                    adjustment, and production workflow.
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        '/contact',
                        undefined,
                        '?category=Product&topic=Soilblock%20Production%20Machine',
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-[#07503f] text-white px-7 py-3 text-[14px] font-semibold tracking-[0.02em] whitespace-nowrap hover:bg-[#123b65] transition-colors"
                  >
                    <span>Discuss Machine Requirements</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <SoilblockMachineSchematic />

                <div className="bg-white rounded-[16px] overflow-hidden border border-[#123b65]/15">
                  <table className="w-full text-left border-collapse">
                    <tbody>
                      {MACHINE_SPECS.map((row) => (
                        <tr
                          key={row.field}
                          className="border-b border-[#efefef] last:border-b-0"
                        >
                          <th className="py-3.5 px-4 sm:px-5 text-[13px] font-semibold text-[#212529] w-1/3 align-top">
                            {row.field}
                          </th>
                          <td className="py-3.5 px-4 sm:px-5 text-[14px] text-[#353535] leading-relaxed tabular-nums">
                            {row.detail}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 7.3 Fresh Agricultural Produce */}
        {showSection('fresh') && (
          <section
            id="fresh-produce"
            className="bg-[#fceace] rounded-[24px] p-7 sm:p-11 scroll-mt-24"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#07503f]">
                  03 · Commodity Trading
                </p>
                <h2 className="font-editorial font-light text-[38px] sm:text-[46px] leading-[1.06] text-[#212529]">
                  Fresh Agricultural Produce
                </h2>
                <p className="text-[16px] leading-[1.64] text-[#353535] max-w-[56ch]">
                  Agronesia is involved in the trading of selected fresh
                  agricultural commodities. Product availability,
                  specifications, order volume, and delivery arrangements are
                  discussed according to buyer requirements and supply
                  conditions.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {FRESH_COMMODITIES.map((item) => (
                    <div
                      key={item.name}
                      className="bg-white rounded-[14px] p-4 space-y-1.5"
                    >
                      <h3 className="text-[15px] font-semibold text-[#212529]">
                        {item.name}
                      </h3>
                      <p className="text-[13px] text-[#353535] leading-relaxed">
                        {item.note}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-[#6d6d6d]">
                  Additional seasonal commodities confirmed prior to supply
                  commitment based on harvest availability.
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        '/contact',
                        undefined,
                        '?category=Trading&topic=Fresh%20Agricultural%20Produce',
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-[#07503f] text-white px-7 py-3 text-[14px] font-semibold tracking-[0.02em] whitespace-nowrap hover:bg-[#123b65] transition-colors"
                  >
                    <span>Send a Trading Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <EditorialPhoto
                  src="/images/agronesia/agronesia-export-logistics.png"
                  alt="Refrigerated container trucks and forklift handling fresh vegetable exports"
                  aspectClass="aspect-[16/10]"
                  className="rounded-[18px]"
                />
                <EditorialPhoto
                  src="/images/agronesia/agronesia-packing-facility.png"
                  alt="Sorted cabbage crates inspected at cold storage facility"
                  aspectClass="aspect-[16/9]"
                  className="rounded-[18px]"
                />
              </div>
            </div>
          </section>
        )}

        {/* 7.4 Frozen Agricultural Products (IN DEVELOPMENT) */}
        {showSection('frozen') && (
          <section
            id="frozen"
            className="bg-white rounded-[24px] p-7 sm:p-11 border border-[#c3cda7] scroll-mt-24"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="space-y-3 max-w-[62ch]">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#123b65]">
                  04 · Product Development Pipeline · Status: In Development
                </p>
                <h2 className="font-editorial font-light text-[34px] sm:text-[42px] leading-[1.08] text-[#212529]">
                  Frozen Agricultural Products
                </h2>
                <p className="text-[16px] leading-[1.64] text-[#353535]">
                  Agronesia is exploring opportunities in frozen agricultural
                  products as part of its product development direction. The
                  focus is on selected commodities and potential post-harvest
                  value creation.
                </p>
                <p className="text-[13px] text-[#6d6d6d]">
                  In Development — commercial availability, processing
                  standards, and facility specifications are currently under
                  evaluation and not yet offered for commercial order.
                </p>
              </div>
              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      '/contact',
                      undefined,
                      '?category=Partnership&topic=Frozen%20Agricultural%20Products%20(Development)',
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-[#353535] text-[#212529] px-6 py-3 text-[14px] font-medium whitespace-nowrap hover:bg-[#07503f] hover:text-white hover:border-[#07503f] transition-colors"
                >
                  <span>Discuss Development</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
