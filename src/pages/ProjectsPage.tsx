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
    <div className="bg-[#FFFFFF]">
      <section className="bg-[#123B65] text-white on-dark py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#DCEBE4] mb-4">
            Projects &amp; Portfolio
          </p>
          <h1 className="text-[36px] sm:text-[52px] font-bold leading-[1.08] tracking-[-0.025em] text-white text-balance max-w-[18ch]">
            Projects &amp; Field Experience
          </h1>
          <p className="mt-5 text-[17px] sm:text-[18px] leading-[1.62] text-[#EAF1F7]/90 max-w-[56ch]">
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
                className={`rounded-lg px-4 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#237A55] text-white'
                    : 'bg-white/10 border border-white/25 text-white hover:bg-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleProjects.map((project, idx) => {
              const surfaces = ['#FFFFFF', '#DCEBE4', '#EAF1F7'];
              const bg = surfaces[idx % surfaces.length];
              const isSoftGreen = bg === '#DCEBE4';
              return (
                <article
                  key={project.id}
                  style={{ backgroundColor: bg }}
                  className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between border shadow-xs ${
                    isSoftGreen ? 'border-[#237A55]/20' : 'border-[#123B65]/12'
                  }`}
                >
                  <div>
                    <EditorialPhoto
                      src={project.image}
                      alt={project.imageAlt}
                      aspectClass="aspect-[4/3]"
                      className="rounded-xl mb-5 bg-white border border-[#123B65]/10"
                      imgClassName={
                        project.category === 'Soilblock'
                          ? 'object-contain bg-white p-3'
                          : 'object-cover hover:scale-[1.03]'
                      }
                    />
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#263746]/80 mb-2">
                      <span
                        className={`font-semibold ${
                          isSoftGreen ? 'text-[#123B65]' : 'text-[#237A55]'
                        }`}
                      >
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>

                    <h2 className="text-[21px] sm:text-[23px] font-bold leading-[1.24] tracking-[-0.015em] text-[#123B65]">
                      {project.title}
                    </h2>

                    <p className="mt-3 text-[14px] leading-[1.65] text-[#263746]">
                      {project.summary}
                    </p>

                    <div className="mt-4 pt-3 border-t border-[#123B65]/10 text-[13px] text-[#263746]">
                      <span className="font-bold text-[#123B65]">Scope: </span>
                      <span>{project.scope}</span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setActiveCase(project)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#123B65] text-white px-5 py-2.5 text-[13px] font-semibold whitespace-nowrap shadow-xs hover:bg-[#237A55] transition-colors"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="bg-[#DCEBE4] border border-[#237A55]/20 rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-[580px] space-y-2">
              <h2 className="text-[28px] sm:text-[36px] font-bold leading-[1.14] tracking-[-0.02em] text-[#123B65]">
                Planning a Nursery, Trading, or Agri-Tech Project?
              </h2>
              <p className="text-[16px] text-[#263746] leading-relaxed">
                Share your operational goals and site conditions to discuss
                practical collaboration with our team.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onNavigate('/contact', undefined, '?category=Project')
              }
              className="self-start md:self-auto inline-flex items-center gap-2 rounded-lg bg-[#123B65] text-white px-6 py-3.5 text-[14px] font-semibold whitespace-nowrap shadow-xs hover:bg-[#237A55] transition-colors"
            >
              <span>Discuss a Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {activeCase && (
        <div
          className="fixed inset-0 z-50 bg-[#123B65]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setActiveCase(null)}
        >
          <div
            className="bg-[#FFFFFF] rounded-2xl max-w-[760px] w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 shadow-xl border border-[#123B65]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold text-[#237A55] mb-1">
                  {activeCase.category} · {activeCase.location} ·{' '}
                  {activeCase.year}
                </p>
                <h3
                  id="case-study-title"
                  className="text-[24px] sm:text-[32px] font-bold leading-[1.18] text-[#123B65]"
                >
                  {activeCase.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCase(null)}
                aria-label="Close case study details"
                className="w-10 h-10 rounded-lg bg-[#EAF1F7] text-[#123B65] inline-flex items-center justify-center hover:bg-[#123B65] hover:text-white transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <EditorialPhoto
              src={activeCase.image}
              alt={activeCase.imageAlt}
              aspectClass="aspect-[16/9]"
              className="rounded-xl bg-[#EAF1F7]/40 border border-[#123B65]/10 mb-7"
              imgClassName={
                activeCase.category === 'Soilblock'
                  ? 'object-contain bg-white p-3'
                  : 'object-cover'
              }
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-[#EAF1F7] rounded-xl p-5 space-y-2 border border-[#123B65]/10">
                <h4 className="text-xs font-bold uppercase tracking-[0.06em] text-[#123B65]">
                  Background
                </h4>
                <p className="text-[14px] leading-[1.6] text-[#263746]">
                  {activeCase.caseStudy.background}
                </p>
              </div>
              <div className="bg-[#EAF1F7] rounded-xl p-5 space-y-2 border border-[#123B65]/10">
                <h4 className="text-xs font-bold uppercase tracking-[0.06em] text-[#123B65]">
                  Our Scope
                </h4>
                <p className="text-[14px] leading-[1.6] text-[#263746]">
                  {activeCase.caseStudy.ourScope}
                </p>
              </div>
              <div className="bg-[#EAF1F7] rounded-xl p-5 space-y-2 border border-[#123B65]/10">
                <h4 className="text-xs font-bold uppercase tracking-[0.06em] text-[#123B65]">
                  Implementation
                </h4>
                <p className="text-[14px] leading-[1.6] text-[#263746]">
                  {activeCase.caseStudy.implementation}
                </p>
              </div>
              <div className="bg-[#DCEBE4] rounded-xl p-5 space-y-2 border border-[#237A55]/20">
                <h4 className="text-xs font-bold uppercase tracking-[0.06em] text-[#123B65]">
                  Outcome &amp; Status
                </h4>
                <p className="text-[14px] leading-[1.6] text-[#263746]">
                  {activeCase.caseStudy.outcome}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#123B65]/10">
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
                className="inline-flex items-center gap-2 rounded-lg bg-[#123B65] text-white px-6 py-3 text-[14px] font-semibold hover:bg-[#237A55] transition-colors"
              >
                <span>Inquire About This Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setActiveCase(null)}
                className="rounded-lg border border-[#123B65]/25 text-[#123B65] px-6 py-2.5 text-[14px] font-semibold hover:bg-[#EAF1F7] transition-colors"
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
