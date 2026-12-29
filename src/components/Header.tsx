import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Globe,
  GraduationCap,
  Layers,
  Menu,
  X,
} from 'lucide-react';
import {
  ALL_PROGRAM_SECTIONS,
  STUDY_ABROAD_COUNTRIES,
} from '../data/siteData';
import type { ModalState, Program } from '../types';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  onOpenModal: (modal: ModalState) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenDProfPage: () => void;
  isDProfActive?: boolean;
}

type ActiveMenu = 'upskilling' | 'abroad' | 'iitiim' | 'more' | null;

export function UpGradLogo({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center select-none ${
        light ? 'bg-white rounded-xl px-3.5 py-2 shadow-sm' : ''
      }`}
      aria-label="FLEXZO Corporate & Financial Provider"
    >
      <img
        src="/assets/aistudio/b9275b18-5667-468c-8668-890d35b28873_1c2a9cc6.png"
        alt="FLEXZO Corporate & Financial Provider"
        className="h-8 md:h-10 w-auto object-contain block"
      />
    </span>
  );
}

export function Header({
  onOpenModal,
  onNavigateSection,
  onOpenDProfPage,
  isDProfActive = false,
}: HeaderProps) {
  const [activeMenu, setActiveMenu] = useState<ActiveMenu>(null);
  const [selectedDomain, setSelectedDomain] = useState<string>('ai');
  const [selectedCountryIdx, setSelectedCountryIdx] = useState<number>(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const openMenu = (menu: ActiveMenu) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveMenu(menu);
  };

  const scheduleCloseMenu = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMenu(null);
      closeTimerRef.current = null;
    }, 180);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const allPrograms = useMemo<Program[]>(() => {
    const map = new Map<string, Program>();
    ALL_PROGRAM_SECTIONS.forEach((sec) => {
      sec.programs.forEach((p) => {
        if (!map.has(p.name)) map.set(p.name, p);
      });
    });
    return Array.from(map.values());
  }, []);

  const domains = useMemo(
    () => [
      {
        id: 'ai',
        label: 'AI & Agentic AI',
        items: allPrograms.filter((p) =>
          /ai|agentic|quantum/i.test(p.name + ' ' + (p.category || ''))
        ),
        skills: ['Generative AI', 'Agentic Workflows', 'LLMs', 'Prompt Engineering', 'MLOps'],
      },
      {
        id: 'data',
        label: 'Data Science & Analytics',
        items: allPrograms.filter((p) =>
          /data|analytics|machine learning|ml/i.test(p.name)
        ),
        skills: ['Python', 'SQL', 'Deep Learning', 'Tableau', 'Power BI'],
      },
      {
        id: 'mba',
        label: 'MBA & Management',
        items: allPrograms.filter((p) =>
          /mba|management|leadership|ylp|cto/i.test(p.name)
        ),
        skills: ['Finance', 'Business Strategy', 'Product Management', 'HRM', 'Operations'],
      },
      {
        id: 'doctorate',
        label: 'Doctorate (DBA)',
        items: allPrograms.filter((p) => /doctor|dba/i.test(p.name)),
        skills: ['Emerging Tech', 'Executive Research', 'AI Governance', 'Strategic Leadership'],
      },
      {
        id: 'marketing',
        label: 'Marketing & Growth',
        items: allPrograms.filter((p) => /marketing|content|digital/i.test(p.name)),
        skills: ['Performance Marketing', 'SEO & SEM', 'Brand Strategy', 'Social Media'],
      },
    ],
    [allPrograms]
  );

  const iitIimPrograms = useMemo(
    () =>
      allPrograms.filter((p) =>
        /iit|iim|iiit/i.test(p.universityName + ' ' + p.name)
      ),
    [allPrograms]
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const currentDomain = domains.find((d) => d.id === selectedDomain) || domains[0];
  const currentCountry = STUDY_ABROAD_COUNTRIES[selectedCountryIdx] || STUDY_ABROAD_COUNTRIES[0];

  const handleToggle = (menu: ActiveMenu) => {
    setActiveMenu((prev) => (prev === menu ? null : menu));
  };

  return (
    <header
      ref={navRef}
      onMouseLeave={scheduleCloseMenu}
      className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none"
    >
      <div
        className={`pointer-events-auto mx-auto max-w-[1440px] rounded-full transition-all duration-300 border ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.12)] border-[#e6e6e6]'
            : 'bg-[#f9f9f9]/95 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.08)] border-white/80'
        }`}
      >
        <div className="flex items-center justify-between h-[60px] md:h-[68px] px-4 md:px-7">
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('top');
              setActiveMenu(null);
            }}
            className="flex items-center shrink-0 focus:outline-none"
          >
            <UpGradLogo />
          </a>

          {/* Desktop Navigation — opens automatically on mouse hover */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5" aria-label="Main navigation">
            <button
              type="button"
              onMouseEnter={() => openMenu('upskilling')}
              onFocus={() => openMenu('upskilling')}
              onClick={() => handleToggle('upskilling')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[13.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeMenu === 'upskilling'
                  ? 'bg-[#02361c]/10 text-[#02361c]'
                  : 'text-[#333333] hover:text-[#02361c] hover:bg-black/5'
              }`}
            >
              Upskilling Courses
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  activeMenu === 'upskilling' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <button
              type="button"
              onMouseEnter={() => openMenu('abroad')}
              onFocus={() => openMenu('abroad')}
              onClick={() => handleToggle('abroad')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[13.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeMenu === 'abroad'
                  ? 'bg-[#02361c]/10 text-[#02361c]'
                  : 'text-[#333333] hover:text-[#02361c] hover:bg-black/5'
              }`}
            >
              Study Abroad
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  activeMenu === 'abroad' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <button
              type="button"
              onMouseEnter={() => openMenu('iitiim')}
              onFocus={() => openMenu('iitiim')}
              onClick={() => handleToggle('iitiim')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[13.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeMenu === 'iitiim'
                  ? 'bg-[#02361c]/10 text-[#02361c]'
                  : 'text-[#333333] hover:text-[#02361c] hover:bg-black/5'
              }`}
            >
              IIT/IIM Courses
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  activeMenu === 'iitiim' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <button
              type="button"
              onMouseEnter={() => openMenu(null)}
              onClick={() => {
                setActiveMenu(null);
                onOpenDProfPage();
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13.5px] font-bold whitespace-nowrap transition-colors cursor-pointer border ${
                isDProfActive
                  ? 'bg-[#b88024] text-white border-[#b88024]'
                  : 'bg-[#f7f1e3] text-[#7a5416] border-[#e6d5a9] hover:bg-[#b88024] hover:text-white hover:border-[#b88024]'
              }`}
            >
              D.Prof. 2027
            </button>

            <button
              type="button"
              onMouseEnter={() => openMenu(null)}
              onClick={() => {
                setActiveMenu(null);
                onNavigateSection('microsoft-genai');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[13.5px] font-semibold whitespace-nowrap text-[#333333] hover:text-[#02361c] hover:bg-black/5 transition-colors cursor-pointer"
            >
              School of Tech
            </button>

            <button
              type="button"
              onMouseEnter={() => openMenu('more')}
              onFocus={() => openMenu('more')}
              onClick={() => handleToggle('more')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[13.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeMenu === 'more'
                  ? 'bg-[#02361c]/10 text-[#02361c]'
                  : 'text-[#333333] hover:text-[#02361c] hover:bg-black/5'
              }`}
            >
              More
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  activeMenu === 'more' ? 'rotate-180' : ''
                }`}
              />
            </button>
          </nav>

          {/* Right CTA */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setActiveMenu(null);
                onOpenModal({
                  type: 'lead',
                  title: 'Create your free FLEXZO account',
                  subtitle: 'Get personalized program matches, syllabus PDFs, and 1-on-1 career counseling.',
                  ctaLabel: 'Sign Up Free',
                  context: 'Header Sign Up',
                });
              }}
              className="inline-flex items-center justify-center bg-[#02361c] hover:bg-[#06522c] text-white text-[13px] md:text-[14px] font-semibold px-5 md:px-6 py-2.5 rounded-full shadow-[0_4px_14px_rgba(2,54,28,0.3)] transition-all whitespace-nowrap cursor-pointer"
            >
              Sign Up
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#333333] hover:bg-black/5 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Mega Menu Panel — seamless hover bridge keeps menu open */}
      {activeMenu && (
        <div
          onMouseEnter={() => {
            if (closeTimerRef.current !== null) {
              window.clearTimeout(closeTimerRef.current);
              closeTimerRef.current = null;
            }
          }}
          onMouseLeave={scheduleCloseMenu}
          className="hidden lg:block pointer-events-auto mx-auto max-w-[1280px] pt-2.5"
        >
          <div className="rounded-2xl bg-white border border-[#e6e6e6] shadow-[0_24px_60px_rgba(0,0,0,0.16)] overflow-hidden animate-modal-in">
          {activeMenu === 'upskilling' && (
            <div className="grid grid-cols-12 min-h-[360px]">
              <div className="col-span-3 bg-[#f9f9f9] border-r border-[#e6e6e6] p-4 flex flex-col gap-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#999999] px-3 py-2">
                  Explore Domains
                </p>
                {domains.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onMouseEnter={() => setSelectedDomain(d.id)}
                    onClick={() => setSelectedDomain(d.id)}
                    className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-left text-[14px] font-semibold transition-colors cursor-pointer ${
                      selectedDomain === d.id
                        ? 'bg-white text-[#02361c] shadow-sm border border-[#e6e6e6]'
                        : 'text-[#333333] hover:bg-white/60'
                    }`}
                  >
                    <span>{d.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                  </button>
                ))}
              </div>
              <div className="col-span-9 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[16px] font-bold text-[#131313] flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#02361c]" />
                      {currentDomain.label} Programs
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveMenu(null);
                        onNavigateSection('popular-programs');
                      }}
                      className="text-[13px] font-semibold text-[#02361c] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      View all programs <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-3.5">
                    {currentDomain.items.slice(0, 6).map((prog) => (
                      <button
                        key={prog.id}
                        type="button"
                        onClick={() => {
                          setActiveMenu(null);
                          onOpenModal({ type: 'program', program: prog });
                        }}
                        className="group text-left p-3.5 rounded-xl border border-[#e6e6e6] hover:border-[#02361c]/40 hover:shadow-md transition-all bg-white cursor-pointer flex flex-col justify-between"
                      >
                        <div>
                          <p className="text-[11px] font-semibold text-[#666666] mb-1 truncate">
                            {prog.universityName}
                          </p>
                          <p className="text-[13px] font-bold text-[#131313] group-hover:text-[#02361c] leading-snug line-clamp-2">
                            {prog.name}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-[#666666]">
                          <span>{prog.programType}</span>
                          {prog.duration && <span>{prog.duration}</span>}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-[#e6e6e6] flex items-center gap-2 flex-wrap">
                  <span className="text-[12px] font-bold text-[#666666] mr-1">Top Skills:</span>
                  {currentDomain.skills.map((skill) => (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => {
                        setActiveMenu(null);
                        onNavigateSection('popular-programs');
                      }}
                      className="text-[12px] font-medium text-[#333333] bg-[#f5f5f5] hover:bg-[#02361c]/10 hover:text-[#02361c] px-3 py-1 rounded-full transition-colors cursor-pointer"
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeMenu === 'abroad' && (
            <div className="grid grid-cols-12 min-h-[340px]">
              <div className="col-span-3 bg-[#f9f9f9] border-r border-[#e6e6e6] p-4 grid grid-cols-1 gap-0.5 max-h-[380px] overflow-y-auto">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#999999] px-3 py-2">
                  Top Destinations
                </p>
                {STUDY_ABROAD_COUNTRIES.map((country, idx) => (
                  <button
                    key={country.name}
                    type="button"
                    onMouseEnter={() => setSelectedCountryIdx(idx)}
                    onClick={() => setSelectedCountryIdx(idx)}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-[13px] font-semibold transition-colors cursor-pointer ${
                      selectedCountryIdx === idx
                        ? 'bg-white text-[#02361c] shadow-sm border border-[#e6e6e6]'
                        : 'text-[#333333] hover:bg-white/60'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5 shrink-0 opacity-70" />
                    <span>Study in {country.name}</span>
                  </button>
                ))}
              </div>
              <div className="col-span-9 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-[16px] font-bold text-[#131313]">
                      Featured Universities in {currentCountry.name}
                    </h3>
                    <p className="text-[12px] text-[#666666] mt-0.5">
                      {currentCountry.usps.map((u) => `${u.heading} ${u.subHeading}`).slice(0, 2).join(' · ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMenu(null);
                      onNavigateSection('study-abroad');
                    }}
                    className="text-[13px] font-semibold text-[#02361c] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    Explore {currentCountry.name} <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {currentCountry.programs.map((p) => (
                    <div
                      key={p.programName}
                      onClick={() => {
                        setActiveMenu(null);
                        onNavigateSection('study-abroad');
                      }}
                      className="rounded-xl border border-[#e6e6e6] hover:border-[#02361c]/40 overflow-hidden cursor-pointer group transition-all hover:shadow-md flex"
                    >
                      <div className="w-32 shrink-0 bg-neutral-100 overflow-hidden">
                        <SafeImage
                          src={p.backgroundImage}
                          alt={p.universityName}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-3.5 flex flex-col justify-between min-w-0">
                        <div>
                          <p className="text-[11px] font-semibold text-[#666666] truncate">
                            {p.universityName}
                          </p>
                          <p className="text-[14px] font-bold text-[#131313] group-hover:text-[#02361c] leading-snug mt-0.5">
                            {p.programName}
                          </p>
                        </div>
                        <p className="text-[12px] font-medium text-[#9a6b19] mt-2">
                          {p.programType} · {p.programDuration}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeMenu === 'iitiim' && (
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[16px] font-bold text-[#131313] flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-[#02361c]" />
                  Executive Programs from IITs, IIMs &amp; IIIT Bangalore
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setActiveMenu(null);
                    onNavigateSection('trending-ai');
                  }}
                  className="text-[13px] font-semibold text-[#02361c] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Browse all <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {iitIimPrograms.slice(0, 6).map((prog) => (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => {
                      setActiveMenu(null);
                      onOpenModal({ type: 'program', program: prog });
                    }}
                    className="group text-left p-4 rounded-xl border border-[#e6e6e6] hover:border-[#02361c]/40 hover:shadow-md transition-all cursor-pointer"
                  >
                    <p className="text-[11px] font-semibold text-[#02361c] mb-1">
                      {prog.universityName}
                    </p>
                    <p className="text-[13px] font-bold text-[#131313] group-hover:text-[#02361c] line-clamp-2 leading-snug">
                      {prog.name}
                    </p>
                    <p className="text-[12px] text-[#666666] mt-2">
                      {prog.programType} {prog.duration ? `· ${prog.duration}` : ''}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeMenu === 'more' && (
            <div className="p-6 grid grid-cols-3 gap-6">
              <div>
                <h4 className="text-[12px] font-bold uppercase tracking-wider text-[#999999] mb-3">
                  Learn &amp; Grow
                </h4>
                <ul className="space-y-2.5 text-[14px] font-medium text-[#333333]">
                  {[
                    { label: 'Free Masterclasses', target: 'masterclasses' },
                    { label: 'Explore All Verticals', target: 'verticals' },
                    { label: 'Microsoft Gen AI Hub', target: 'microsoft-genai' },
                    { label: 'Leadership Programs', target: 'leadership-roles' },
                  ].map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveMenu(null);
                          onNavigateSection(item.target);
                        }}
                        className="hover:text-[#02361c] transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-[12px] font-bold uppercase tracking-wider text-[#999999] mb-3">
                  Why FLEXZO
                </h4>
                <ul className="space-y-2.5 text-[14px] font-medium text-[#333333]">
                  {[
                    { label: 'Graduate Stories', target: 'testimonials' },
                    { label: 'Renowned Faculty', target: 'instructors' },
                    { label: 'What Gives Us an Edge', target: 'why-upgrad' },
                    { label: 'Awards & Recognition', target: 'awards' },
                  ].map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveMenu(null);
                          onNavigateSection(item.target);
                        }}
                        className="hover:text-[#02361c] transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#f9f9f9] rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <p className="text-[15px] font-bold text-[#131313]">Need career guidance?</p>
                  <p className="text-[13px] text-[#666666] mt-1">
                    Speak directly with an admissions counselor available 7 days a week.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveMenu(null);
                    onOpenModal({ type: 'callback', defaultTopic: 'General Career Guidance' });
                  }}
                  className="mt-4 inline-flex items-center justify-center bg-[#02361c] hover:bg-[#06522c] text-white text-[13px] font-semibold px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  Request a Call Back
                </button>
              </div>
            </div>
          )}
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden pointer-events-auto">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-[85%] max-w-[360px] bg-white shadow-2xl flex flex-col p-5 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#e6e6e6]">
              <UpGradLogo />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-neutral-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="py-4 flex flex-col gap-1">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDProfPage();
                }}
                className="text-left px-3 py-3 rounded-xl text-[15px] font-bold text-[#7a5416] bg-[#f7f1e3] border border-[#e6d5a9] mb-2 flex items-center justify-between cursor-pointer"
              >
                D.Prof. Dubai 2027 — Apply Now
                <ArrowRight className="w-4 h-4" />
              </button>
              {[
                { label: 'Trending AI Courses', target: 'trending-ai' },
                { label: 'Most Popular Programs', target: 'popular-programs' },
                { label: 'Study Abroad', target: 'study-abroad' },
                { label: 'Leadership Roles', target: 'leadership-roles' },
                { label: 'Microsoft Gen AI Hub', target: 'microsoft-genai' },
                { label: 'Free Masterclasses', target: 'masterclasses' },
                { label: 'Areas of Interest', target: 'verticals' },
                { label: 'Alumni Stories', target: 'testimonials' },
                { label: 'Faculty & Mentors', target: 'instructors' },
                { label: 'Why FLEXZO', target: 'why-upgrad' },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigateSection(item.target);
                  }}
                  className="text-left px-3 py-3 rounded-xl text-[15px] font-semibold text-[#333333] hover:bg-[#f9f9f9] hover:text-[#02361c] flex items-center justify-between cursor-pointer"
                >
                  {item.label}
                  <ArrowRight className="w-4 h-4 opacity-50" />
                </button>
              ))}
            </div>
            <div className="mt-auto pt-4 border-t border-[#e6e6e6] space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal({ type: 'callback' });
                }}
                className="w-full py-3 rounded-full border border-[#e6e6e6] text-[14px] font-semibold text-[#333333] hover:bg-[#f5f5f5] cursor-pointer"
              >
                Talk to an Expert
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal({
                    type: 'lead',
                    title: 'Create your free FLEXZO account',
                    subtitle: 'Get personalized program matches and syllabus PDFs.',
                    ctaLabel: 'Sign Up Free',
                  });
                }}
                className="w-full py-3 rounded-full bg-[#02361c] text-white text-[14px] font-semibold hover:bg-[#06522c] cursor-pointer"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
