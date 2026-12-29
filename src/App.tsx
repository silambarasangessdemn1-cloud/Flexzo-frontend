import { useCallback, useEffect, useState } from 'react';
import { AdminPage } from './components/AdminPage';
import { AwardsAndSupport } from './components/AwardsAndSupport';
import { DProfPage } from './components/DProfPage';
import { FloatingWidgets } from './components/FloatingWidgets';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InstructorsSection } from './components/InstructorsSection';
import { Modals } from './components/Modals';
import { PartnerMarquee } from './components/PartnerMarquee';
import { ProgramCarousel } from './components/ProgramCarousel';
import { PromoAndMasterclasses } from './components/PromoAndMasterclasses';
import { StudyAbroadSection } from './components/StudyAbroadSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { VerticalsGrid } from './components/VerticalsGrid';
import { WhyUpgradSection } from './components/WhyUpgradSection';
import {
  LEADERSHIP_SECTION,
  MICROSOFT_SECTION,
  POPULAR_SECTION,
  TRENDING_SECTION,
} from './data/siteData';
import type { ModalState } from './types';

type ActivePage = 'home' | 'dprof' | 'admin';

const ROUTES: Record<ActivePage, string> = {
  home: '/',
  dprof: '/doctorate-of-professional-recognition',
  admin: '/admin',
};

const PAGE_TITLES: Record<ActivePage, string> = {
  home: 'FLEXZO® — Corporate & Financial Provider',
  dprof: 'Doctorate of Professional Recognition (D.Prof.) | FLEXZO®',
  admin: 'Admin Dashboard | FLEXZO®',
};

function resolvePageFromLocation(): ActivePage {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (path === '/admin' || window.location.hash === '#admin') {
    return 'admin';
  }
  if (path === '/doctorate-of-professional-recognition' || path === '/dprof') {
    return 'dprof';
  }
  return 'home';
}

export default function App() {
  const [modal, setModal] = useState<ModalState>({ type: 'none' });
  const [activePage, setActivePage] = useState<ActivePage>(() => resolvePageFromLocation());

  // Normalize legacy #admin hash or /dprof alias to canonical path on initial load
  useEffect(() => {
    const canonical = ROUTES[activePage];
    const current = window.location.pathname.replace(/\/+$/, '') || '/';
    if (window.location.hash === '#admin' || (activePage !== 'home' && current !== canonical)) {
      window.history.replaceState(null, '', canonical);
    }
  }, [activePage]);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  useEffect(() => {
    const syncFromUrl = () => {
      const next = resolvePageFromLocation();
      setActivePage(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  const navigateToPage = useCallback((page: ActivePage) => {
    const targetPath = ROUTES[page];
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenDProfPage = useCallback(() => {
    navigateToPage('dprof');
  }, [navigateToPage]);

  const handleOpenAdminPage = useCallback(() => {
    navigateToPage('admin');
  }, [navigateToPage]);

  const handleBackHome = useCallback(() => {
    navigateToPage('home');
  }, [navigateToPage]);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      const scrollToTarget = () => {
        if (sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (activePage !== 'home') {
        window.history.pushState(null, '', sectionId === 'top' ? '/' : `/#${sectionId}`);
        setActivePage('home');
        window.setTimeout(scrollToTarget, 60);
      } else {
        scrollToTarget();
      }
    },
    [activePage]
  );

  return (
    <div className="min-h-screen bg-white text-[#1f2b24] flex flex-col">
      <Header
        onOpenModal={setModal}
        onNavigateSection={handleNavigateSection}
        onOpenDProfPage={handleOpenDProfPage}
        isDProfActive={activePage === 'dprof'}
      />

      <main className="flex-1">
        {activePage === 'admin' ? (
          <AdminPage
            onBackHome={handleBackHome}
            onOpenDProfPage={handleOpenDProfPage}
            onOpenModal={setModal}
          />
        ) : activePage === 'dprof' ? (
          <DProfPage
            onBackHome={handleBackHome}
            onOpenModal={setModal}
          />
        ) : (
          <>
            <HeroSection
              onOpenModal={setModal}
              onNavigateSection={handleNavigateSection}
            />

            {/* Featured Upcoming 2nd Page Banner: D.Prof. Dubai 2027 */}
            <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
              <div className="rounded-3xl overflow-hidden bg-gradient-to-r from-[#081b3d] via-[#062b18] to-[#02361c] text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_14px_38px_rgba(2,54,28,0.18)] border border-[#d4a246]/30">
                <div className="flex items-center gap-5 min-w-0">
                  <div className="hidden sm:flex items-center justify-center bg-white rounded-2xl px-4 py-3 border border-[#e3b864]/50 shrink-0 shadow-md">
                    <img
                      src="/assets/aistudio/b9275b18-5667-468c-8668-890d35b28873_1c2a9cc6.png"
                      alt="FLEXZO Corporate & Financial Provider"
                      className="h-10 w-auto object-contain block"
                    />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#e3b864]">
                      Upcoming Conferment · 31 January 2027 · Dubai, UAE
                    </p>
                    <h2 className="font-serif-hero font-bold text-[20px] sm:text-[24px] leading-snug mt-1">
                      Doctorate of Professional Recognition (D.Prof.)
                    </h2>
                    <p className="text-[13px] text-white/80 mt-1">
                      EPSRU Smart University (Delaware, USA) &nbsp;·&nbsp; Applications
                      close <strong>5 January 2027</strong>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleOpenDProfPage}
                  className="shrink-0 bg-[#b88024] hover:bg-[#d4a246] text-white text-[14px] font-bold px-7 py-3.5 rounded-full shadow-[0_8px_24px_rgba(184,128,36,0.35)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Open Application Form →
                </button>
              </div>
            </section>

            <PartnerMarquee />

            <ProgramCarousel
              section={TRENDING_SECTION}
              onOpenModal={setModal}
            />

            <ProgramCarousel
              section={POPULAR_SECTION}
              onOpenModal={setModal}
              bgClassName="bg-white"
            />

            <StudyAbroadSection onOpenModal={setModal} />

            <ProgramCarousel
              section={LEADERSHIP_SECTION}
              onOpenModal={setModal}
              bgClassName="bg-[#f9f9f9]"
            />

            <ProgramCarousel
              section={MICROSOFT_SECTION}
              onOpenModal={setModal}
              bgClassName="bg-white"
            />

            <PromoAndMasterclasses
              onOpenModal={setModal}
              onNavigateSection={handleNavigateSection}
            />

            <VerticalsGrid onNavigateSection={handleNavigateSection} />

            <TestimonialsSection onOpenModal={setModal} />

            <InstructorsSection />

            <WhyUpgradSection onNavigateSection={handleNavigateSection} />

            <AwardsAndSupport onOpenModal={setModal} />
          </>
        )}
      </main>

      <Footer
        onOpenModal={setModal}
        onNavigateSection={handleNavigateSection}
        onOpenAdminPage={handleOpenAdminPage}
      />

      <FloatingWidgets onOpenModal={setModal} />

      <Modals
        modal={modal}
        onClose={() => setModal({ type: 'none' })}
        onOpenModal={setModal}
      />
    </div>
  );
}
