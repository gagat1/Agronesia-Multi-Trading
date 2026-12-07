import { useState, useEffect, useCallback } from 'react';
import { Layout } from './components/Layout';
import { PageRoute, ROUTE_META } from './data/agronesiaData';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ApproachPage } from './pages/ApproachPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';

const VALID_ROUTES = new Set<PageRoute>([
  '/',
  '/about',
  '/services',
  '/products',
  '/projects',
  '/approach',
  '/contact',
  '/privacy',
]);

function normalizePath(pathname: string): PageRoute {
  const cleaned = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (cleaned === '/business') {
    return '/services';
  }
  if (VALID_ROUTES.has(cleaned as PageRoute)) {
    return cleaned as PageRoute;
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    normalizePath(window.location.pathname),
  );
  const [searchQuery, setSearchQuery] = useState<string>(
    () => window.location.search,
  );

  const syncSeoMeta = useCallback((activeRoute: PageRoute) => {
    const meta = ROUTE_META[activeRoute] ?? ROUTE_META['/'];
    document.title = meta.title;

    const updateMetaTag = (
      selector: string,
      attr: 'name' | 'property',
      key: string,
      value: string,
    ) => {
      let tag = document.querySelector<HTMLMetaElement>(selector);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.content = value;
    };

    updateMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    updateMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    updateMetaTag(
      'meta[property="og:description"]',
      'property',
      'og:description',
      meta.description,
    );

    const canonicalHref = `${window.location.origin}${activeRoute}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalHref;
  }, []);

  useEffect(() => {
    syncSeoMeta(route);
  }, [route, syncSeoMeta]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizePath(window.location.pathname));
      setSearchQuery(window.location.search);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (targetRoute: PageRoute, hash?: string, query?: string) => {
      const nextUrl = `${targetRoute}${query ?? ''}${hash ?? ''}`;
      window.history.pushState({}, '', nextUrl);
      setRoute(targetRoute);
      setSearchQuery(query ?? '');

      if (hash) {
        const id = hash.replace(/^#/, '');
        window.setTimeout(() => {
          const el = document.getElementById(id);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [],
  );

  return (
    <Layout currentRoute={route} onNavigate={navigate}>
      {route === '/' && <HomePage onNavigate={navigate} />}
      {route === '/about' && <AboutPage onNavigate={navigate} />}
      {route === '/services' && <ServicesPage onNavigate={navigate} />}
      {route === '/products' && <ProductsPage onNavigate={navigate} />}
      {route === '/projects' && <ProjectsPage onNavigate={navigate} />}
      {route === '/approach' && <ApproachPage onNavigate={navigate} />}
      {route === '/contact' && (
        <ContactPage onNavigate={navigate} searchQuery={searchQuery} />
      )}
      {route === '/privacy' && <PrivacyPage onNavigate={navigate} />}
    </Layout>
  );
}
