import React, { useState, useEffect } from 'react';
import { CheckCircle2, Menu, X, ArrowUpRight } from 'lucide-react';
import { AgronesiaMark } from './AgronesiaMark';
import {
  COMPANY_CONTACT_INFO,
  MARQUEE_ITEMS,
  PageRoute,
  SERVICE_PILLARS,
} from '../data/agronesiaData';

interface LayoutProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
  children: React.ReactNode;
}

const NAV_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'About Us', route: '/about' },
  { label: 'Our Services', route: '/services' },
  { label: 'Products', route: '/products' },
  { label: 'Projects', route: '/projects' },
  { label: 'Our Approach', route: '/approach' },
];

export const Layout: React.FC<LayoutProps> = ({
  currentRoute,
  onNavigate,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentRoute]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute,
    hash?: string,
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route, hash);
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen flex flex-col bg-[#f1efdf] text-[#212529]">
      {/* Top Vivid Lime Marquee Strip */}
      <div
        className="w-full h-8 bg-[#e8fe85] text-[#212529] overflow-hidden flex items-center border-b border-[#07503f]/10"
        aria-label="Agronesia capabilities announcement"
      >
        <div className="animate-marquee flex items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((item, idx) => (
                <span
                  key={`${dup}-${idx}`}
                  className="inline-flex items-center gap-2 px-6 text-[12px] sm:text-[13px] font-medium tracking-[0.025em] whitespace-nowrap"
                >
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-[#07503f]"
                    strokeWidth={1.8}
                  />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Sticky Forest Ink Header — Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 w-full bg-[#07503f] text-white on-dark border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label="Agronesia Multi Trading Home"
            className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#e8fe85]"
          >
            <AgronesiaMark variant="header" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[15px] font-normal text-white/90"
          >
            {NAV_LINKS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 border-b ${
                    isActive
                      ? 'text-white border-[#e8fe85] font-medium'
                      : 'text-white/85 border-transparent hover:text-white hover:border-white/50'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-white text-[#212529] px-5 py-2.5 text-[14px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#e8fe85]"
            >
              Contact Our Team
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-white hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#07503f] border-t border-white/15 px-5 py-6">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className={`px-4 py-3 rounded-[14px] text-base transition-colors ${
                  currentRoute === '/'
                    ? 'bg-white/15 text-white font-medium'
                    : 'text-white/85 hover:bg-white/10'
                }`}
              >
                Home
              </a>
              {NAV_LINKS.map((item) => (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  className={`px-4 py-3 rounded-[14px] text-base transition-colors ${
                    currentRoute === item.route
                      ? 'bg-white/15 text-white font-medium'
                      : 'text-white/85 hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className="mt-3 inline-flex items-center justify-center rounded-full bg-white text-[#212529] px-6 py-3 text-[15px] font-medium hover:bg-[#e8fe85] transition-colors"
              >
                Contact Our Team
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Global Forest Ink Footer */}
      <footer className="bg-[#07503f] text-white on-dark pt-20 sm:pt-28 pb-12">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/15">
            {/* Brand Summary */}
            <div className="lg:col-span-4 space-y-5">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="inline-block"
              >
                <AgronesiaMark variant="footer" showSubtext />
              </a>
              <p className="text-[15px] leading-relaxed text-white/80 max-w-[38ch]">
                Agronesia Multi Trading is an agribusiness company connecting
                agricultural trade, product development, farming services, and
                agricultural technology.
              </p>
              <p className="text-xs tracking-[0.03em] text-[#e8fe85]">
                Growing Agriculture, Connecting Opportunities.
              </p>
            </div>

            {/* Footer Columns */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-white/60 mb-4">
                  Company
                </h2>
                <ul className="space-y-3 text-[14px]">
                  <li>
                    <a
                      href="/about"
                      onClick={(e) => handleLinkClick(e, '/about')}
                      className="text-white/90 hover:text-[#e8fe85] transition-colors"
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="/approach"
                      onClick={(e) => handleLinkClick(e, '/approach')}
                      className="text-white/90 hover:text-[#e8fe85] transition-colors"
                    >
                      Our Approach
                    </a>
                  </li>
                  <li>
                    <a
                      href="/projects"
                      onClick={(e) => handleLinkClick(e, '/projects')}
                      className="text-white/90 hover:text-[#e8fe85] transition-colors"
                    >
                      Projects
                    </a>
                  </li>
                  <li>
                    <a
                      href="/products"
                      onClick={(e) => handleLinkClick(e, '/products')}
                      className="text-white/90 hover:text-[#e8fe85] transition-colors"
                    >
                      Products
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-white/60 mb-4">
                  Our Services
                </h2>
                <ul className="space-y-2.5 text-[14px]">
                  {SERVICE_PILLARS.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`/services#${s.id}`}
                        onClick={(e) =>
                          handleLinkClick(e, '/services', `#${s.id}`)
                        }
                        className="text-white/90 hover:text-[#e8fe85] transition-colors"
                      >
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-white/60 mb-4">
                  Contact
                </h2>
                <ul className="space-y-3 text-[14px] text-white/85">
                  <li>
                    <a
                      href="/contact"
                      onClick={(e) => handleLinkClick(e, '/contact')}
                      className="inline-flex items-center gap-1 text-white hover:text-[#e8fe85] transition-colors font-medium"
                    >
                      <span>Business Inquiry Form</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${COMPANY_CONTACT_INFO.email}`}
                      className="text-white/90 hover:text-[#e8fe85] transition-colors break-all text-[13px]"
                    >
                      {COMPANY_CONTACT_INFO.email}
                    </a>
                  </li>
                  <li className="text-white/80 text-[13px] leading-relaxed">
                    {COMPANY_CONTACT_INFO.address}
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-white/60 mb-4">
                  Legal
                </h2>
                <ul className="space-y-3 text-[14px]">
                  <li>
                    <a
                      href="/privacy"
                      onClick={(e) => handleLinkClick(e, '/privacy')}
                      className="text-white/90 hover:text-[#e8fe85] transition-colors"
                    >
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="/privacy#terms"
                      onClick={(e) => handleLinkClick(e, '/privacy', '#terms')}
                      className="text-white/90 hover:text-[#e8fe85] transition-colors"
                    >
                      Terms &amp; Disclosures
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-white/70">
            <p className="tabular-nums">
              &copy; {currentYear} {COMPANY_CONTACT_INFO.companyName}. All rights
              reserved.
            </p>
            <p>{COMPANY_CONTACT_INFO.address} · Integrated Agribusiness</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
