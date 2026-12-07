import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import {
  DOCUMENTED_PROJECTS,
  DocumentedProject,
  PageRoute,
} from '../data/agronesiaData';
import { EditorialPhoto } from '../components/MediaVisuals';

interface ProjectsPageProps {
  onNavigate: (route: PageRoute, hash?: string, query?: string) => void;
}

type CategoryFilter = 'All' | 'Trading' | 'Nursery & Cultivation' | 'Soilblock';

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All');
  const [activeCase, setActiveCase] = useState<DocumentedProject | null>(null);

  const visibleProjects =
    selectedCategory === 'All'
      ? DOCUMENTED_PROJECTS
      : DOCUMENTED_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-[#f1efdf]">
      {/* Page Hero */}
      <section className="bg-[#07503f] text-white on-dark py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#e8fe85] mb-4">
            Projects &amp; Portfolio
          </p>
          <h1 className="font-editorial font-light text-[44px] sm:text-[62px] leading-[1.04] tracking-[-0.014em] text-white text-balance max-w-[18ch]">
            Projects &amp; Field Experience
          </h1>
          <p className="mt-5 text-[18px] leading-[1.58] text-white/85 max-w-[56ch]">
            A closer look at selected work across agricultural production,
            product development, and technology.
          </p>

          <div
            className="mt-9 flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {(
              ['All', 'Trading', 'Nursery & Cultivation', 'Soilblock'] as CategoryFilter[]
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#e8fe85] text-[#212529]'
                    : 'bg-white/10 border border-white/25 text-white hover:bg-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Portfolio Grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleProjects.map((project, idx) => {
              const surfaces = ['#ffffff', '#e6ecd5', '#b2cee7'];
              const bg = surfaces[idx % surfaces.length];
              return (
                <article
                  key={project.id}
                  style={{ backgroundColor: bg }}
                  className="rounded-[20px] p-6 sm:p-7 flex flex-col justify-between border border-[#c3cda7]/40"
                >
                  <div>
                    <EditorialPhoto
                      src={project.image}
                      alt={project.imageAlt}
                      aspectClass="aspect-[4/3]"
                      className="rounded-[14px] mb-5 bg-white"
                      imgClassName={
                        project.category === 'Soilblock'
                          ? 'object-contain bg-white p-3'
                          : 'object-cover hover:scale-[1.03]'
                      }
                    />
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#353535] mb-2">
                      <span className="font-semibold text-[#07503f]">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>

                    <h2 className="font-editorial font-medium text-[28px] leading-[1.15] text-[#212529]">
                      {project.title}
                    </h2>

                    <p className="mt-3 text-[14px] leading-[1.6] text-[#353535]">
                      {project.summary}
                    </p>

                    <div className="mt-4 pt-3 border-t border-[#212529]/10 text-[13px] text-[#212529]">
                      <span className="font-semibold">Scope: </span>
                      <span className="text-[#353535]">{project.scope}</span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setActiveCase(project)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#07503f] text-white px-5 py-2.5 text-[13px] font-medium whitespace-nowrap hover:bg-[#123b65] transition-colors"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Discuss a Project CTA */}
          <div className="bg-[#fceace] rounded-[24px] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-[580px] space-y-2">
              <h2 className="font-editorial font-light text-[34px] sm:text-[42px] leading-[1.08] text-[#212529]">
                Planning a Nursery, Trading, or Agri-Tech Project?
              </h2>
              <p className="text-[16px] text-[#353535] leading-relaxed">
                Share your operational goals and site conditions to discuss
                practical collaboration with our team.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onNavigate('/contact', undefined, '?category=Project')
              }
              className="self-start md:self-auto inline-flex items-center gap-2 rounded-full bg-[#07503f] text-white px-7 py-3.5 text-[14px] font-semibold whitespace-nowrap hover:bg-[#123b65] transition-colors"
            >
              <span>Discuss a Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Case Study Detail Modal */}
      {activeCase && (
        <div
          className="fixed inset-0 z-50 bg-[#07503f]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setActiveCase(null)}
        >
          <div
            className="bg-[#f1efdf] rounded-[24px] max-w-[760px] w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-medium text-[#07503f] mb-1">
                  {activeCase.category} · {activeCase.location} ·{' '}
                  {activeCase.year}
                </p>
                <h3
                  id="case-study-title"
                  className="font-editorial font-medium text-[30px] sm:text-[38px] leading-[1.12] text-[#212529]"
                >
                  {activeCase.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCase(null)}
                aria-label="Close case study details"
                className="w-10 h-10 rounded-full bg-white text-[#212529] inline-flex items-center justify-center hover:bg-[#07503f] hover:text-white transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <EditorialPhoto
              src={activeCase.image}
              alt={activeCase.imageAlt}
              aspectClass="aspect-[16/9]"
              className="rounded-[16px] bg-white mb-7"
              imgClassName={
                activeCase.category === 'Soilblock'
                  ? 'object-contain bg-white p-3'
                  : 'object-cover'
              }
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-white rounded-[16px] p-5 space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#07503f]">
                  Background
                </h4>
                <p className="text-[14px] leading-[1.6] text-[#353535]">
                  {activeCase.caseStudy.background}
                </p>
              </div>
              <div className="bg-white rounded-[16px] p-5 space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#07503f]">
                  Our Scope
                </h4>
                <p className="text-[14px] leading-[1.6] text-[#353535]">
                  {activeCase.caseStudy.ourScope}
                </p>
              </div>
              <div className="bg-white rounded-[16px] p-5 space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#07503f]">
                  Implementation
                </h4>
                <p className="text-[14px] leading-[1.6] text-[#353535]">
                  {activeCase.caseStudy.implementation}
                </p>
              </div>
              <div className="bg-[#e6ecd5] rounded-[16px] p-5 space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#07503f]">
                  Outcome &amp; Status
                </h4>
                <p className="text-[14px] leading-[1.6] text-[#212529]">
                  {activeCase.caseStudy.outcome}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#c3cda7]">
              <button
                type="button"
                onClick={() => {
                  const title = activeCase.title;
                  setActiveCase(null);
                  onNavigate(
                    '/contact',
                    undefined,
                    `?category=Project&topic=${encodeURIComponent(title)}`,
                  );
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#07503f] text-white px-6 py-3 text-[14px] font-semibold hover:bg-[#123b65] transition-colors"
              >
                <span>Inquire About This Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setActiveCase(null)}
                className="rounded-full border border-[#353535] text-[#212529] px-6 py-2.5 text-[14px] font-medium hover:bg-white transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
