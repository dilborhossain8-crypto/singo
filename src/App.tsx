import { useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar, RouteState } from './components/Navbar';
import { SUBSIDIARIES } from './data/singoData';
import { AdminInboxPage } from './pages/AdminInboxPage';
import { FoodErpLoginPage } from './pages/FoodErpLoginPage';
import { HomePage } from './pages/HomePage';
import { InvestorRelationsPage } from './pages/InvestorRelationsPage';
import { SubsidiaryPage } from './pages/SubsidiaryPage';
import { WebmailPage } from './pages/WebmailPage';

function parseHashRoute(): RouteState {
  const hash = window.location.hash || '#/';
  if (hash.startsWith('#/webmail')) {
    return { page: 'webmail' };
  }
  if (hash.startsWith('#/singo-food-erp')) {
    return { page: 'food-erp' };
  }
  if (hash.startsWith('#/investors')) {
    return { page: 'investors' };
  }
  if (hash.startsWith('#/admin')) {
    return { page: 'admin' };
  }
  if (hash.startsWith('#/companies/')) {
    const slug = hash.replace('#/companies/', '').split('/')[0];
    const valid = SUBSIDIARIES.some((s) => s.slug === slug);
    return { page: 'subsidiary', slug: valid ? slug : SUBSIDIARIES[0].slug };
  }
  return { page: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (next: RouteState) => {
    setRoute(next);

    if (next.page === 'webmail') {
      window.location.hash = '#/webmail';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (next.page === 'food-erp') {
      window.location.hash = '#/singo-food-erp';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (next.page === 'investors') {
      window.location.hash = '#/investors';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (next.page === 'admin') {
      window.location.hash = '#/admin';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (next.page === 'subsidiary') {
      window.location.hash = `#/companies/${next.slug}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.location.hash = '#/';
    const targetSection = next.section;
    requestAnimationFrame(() => {
      if (!targetSection || targetSection === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(targetSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar route={route} onNavigate={handleNavigate} />

        <main className="flex-1">
          {route.page === 'home' && <HomePage onNavigate={handleNavigate} />}
          {route.page === 'subsidiary' && (
            <SubsidiaryPage slug={route.slug} onNavigate={handleNavigate} />
          )}
          {route.page === 'investors' && (
            <InvestorRelationsPage onNavigate={handleNavigate} />
          )}
          {route.page === 'webmail' && <WebmailPage onNavigate={handleNavigate} />}
          {route.page === 'food-erp' && <FoodErpLoginPage onNavigate={handleNavigate} />}
          {route.page === 'admin' && <AdminInboxPage onNavigate={handleNavigate} />}
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </ErrorBoundary>
  );
}
