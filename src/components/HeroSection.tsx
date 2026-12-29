import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, TrendingUp, X } from 'lucide-react';
import {
  ALL_PROGRAM_SECTIONS,
  HERO_DATA,
  STUDY_ABROAD_COUNTRIES,
} from '../data/siteData';
import type { ModalState, Program } from '../types';

interface HeroSectionProps {
  onOpenModal: (modal: ModalState) => void;
  onNavigateSection: (sectionId: string) => void;
}

export function HeroSection({ onOpenModal, onNavigateSection }: HeroSectionProps) {
  const [cueIndex, setCueIndex] = useState(0);
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCueIndex((prev) => (prev + 1) % HERO_DATA.cues.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const searchablePrograms = useMemo<Program[]>(() => {
    const list: Program[] = [];
    const seen = new Set<string>();
    ALL_PROGRAM_SECTIONS.forEach((sec) => {
      sec.programs.forEach((p) => {
        if (!seen.has(p.name)) {
          seen.add(p.name);
          list.push(p);
        }
      });
    });
    return list;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return searchablePrograms
      .filter((p) =>
        `${p.name} ${p.universityName} ${p.programType} ${p.category || ''}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 6);
  }, [query, searchablePrograms]);

  const matchingCountries = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return STUDY_ABROAD_COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        'study abroad'.includes(q)
    ).slice(0, 3);
  }, [query]);

  const handleSelectTrending = (term: string) => {
    if (term.toLowerCase().includes('study abroad')) {
      setFocused(false);
      onNavigateSection('study-abroad');
      return;
    }
    setQuery(term);
    setFocused(true);
  };

  return (
    <section id="top" className="w-full">
      {/* Dark Video Hero */}
      <div className="relative w-full min-h-[600px] md:min-h-[660px] lg:min-h-[700px] rounded-b-[28px] md:rounded-b-[40px] overflow-hidden bg-[#011f10] flex flex-col justify-center items-center px-4 sm:px-6 pt-28 pb-16">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.14] opacity-100"
        >
          <source src={HERO_DATA.videoUrl} type="video/mp4" />
        </video>

        {/* Foreground Content */}
        <div className="relative z-10 w-full max-w-[960px] mx-auto text-center flex flex-col items-center">
          {/* Rotating Italic Serif Headline */}
          <h2 className="font-serif-hero italic font-bold text-white text-[34px] sm:text-[46px] md:text-[58px] lg:text-[64px] leading-[1.12] tracking-[-0.02em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
            {HERO_DATA.headline}
          </h2>
          <div className="h-[46px] sm:h-[58px] md:h-[72px] flex items-center justify-center overflow-hidden mt-1">
            <span
              key={HERO_DATA.cues[cueIndex]}
              className="font-serif-hero italic font-bold text-[#e3b864] text-[34px] sm:text-[46px] md:text-[58px] lg:text-[64px] leading-[1.12] tracking-[-0.02em] animate-cue drop-shadow-[0_3px_16px_rgba(0,0,0,0.7)]"
            >
              {HERO_DATA.cues[cueIndex]}
            </span>
          </div>

          {/* Search Bar */}
          <div ref={searchRef} className="relative w-full max-w-[680px] mt-8 md:mt-10">
            <div
              className={`flex items-center bg-white rounded-full h-[54px] md:h-[62px] pl-5 pr-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.34)] border transition-all ${
                focused ? 'border-[#b88024] ring-4 ring-[#b88024]/25' : 'border-white/90'
              }`}
            >
              <Search className="w-5 h-5 text-[#526158] shrink-0 mr-3" />
              <input
                type="text"
                value={query}
                onFocus={() => setFocused(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setFocused(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && results.length > 0) {
                    setFocused(false);
                    onOpenModal({ type: 'program', program: results[0] });
                  }
                }}
                placeholder={HERO_DATA.searchPlaceholder}
                aria-label="Search programs"
                className="w-full bg-transparent text-[14px] md:text-[16px] text-[#011f10] placeholder:text-[#738077] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="p-2 text-[#526158] hover:text-[#011f10] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  if (results.length > 0) {
                    setFocused(false);
                    onOpenModal({ type: 'program', program: results[0] });
                  } else if (query.toLowerCase().includes('abroad')) {
                    setFocused(false);
                    onNavigateSection('study-abroad');
                  } else {
                    setFocused(true);
                  }
                }}
                className="shrink-0 h-[40px] md:h-[46px] px-5 md:px-6 rounded-full bg-[#b88024] hover:bg-[#d4a246] text-white text-[13px] md:text-[14px] font-semibold transition-colors cursor-pointer shadow-sm"
              >
                Explore
              </button>
            </div>

            {/* Search Dropdown */}
            {focused && (
              <div className="absolute left-0 right-0 mt-2.5 bg-white rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.28)] border border-[#e6e6e6] text-left overflow-hidden z-30">
                {!query.trim() ? (
                  <div className="p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#999999] mb-2.5 flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-[#02361c]" /> Trending Searches
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {HERO_DATA.trendingSearches.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => handleSelectTrending(term)}
                          className="text-[13px] font-medium text-[#333333] bg-[#f5f5f5] hover:bg-[#02361c]/10 hover:text-[#02361c] px-3.5 py-1.5 rounded-full transition-colors cursor-pointer capitalize"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : results.length > 0 || matchingCountries.length > 0 ? (
                  <div className="max-h-[340px] overflow-y-auto divide-y divide-[#f2f2f2]">
                    {results.map((prog) => (
                      <button
                        key={prog.id}
                        type="button"
                        onClick={() => {
                          setFocused(false);
                          onOpenModal({ type: 'program', program: prog });
                        }}
                        className="w-full px-4 py-3 hover:bg-[#f9f9f9] flex items-center justify-between gap-3 transition-colors cursor-pointer text-left"
                      >
                        <div className="min-w-0">
                          <p className="text-[14px] font-semibold text-[#131313] truncate">
                            {prog.name}
                          </p>
                          <p className="text-[12px] text-[#666666] truncate">
                            {prog.universityName} · {prog.programType}
                            {prog.duration ? ` · ${prog.duration}` : ''}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#02361c] shrink-0" />
                      </button>
                    ))}
                    {matchingCountries.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => {
                          setFocused(false);
                          onNavigateSection('study-abroad');
                        }}
                        className="w-full px-4 py-3 hover:bg-[#f9f9f9] flex items-center justify-between gap-3 transition-colors cursor-pointer text-left"
                      >
                        <div>
                          <p className="text-[14px] font-semibold text-[#131313]">
                            Study in {c.name}
                          </p>
                          <p className="text-[12px] text-[#666666]">
                            {c.programs.map((p) => p.universityName).join(' · ')}
                          </p>
                        </div>
                        <span className="text-[11px] font-semibold text-[#9a6b19] bg-[#f7f1e3] px-2.5 py-1 rounded-full shrink-0">
                          Study Abroad
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-5 text-center">
                    <p className="text-[14px] text-[#666666]">
                      No exact match for &ldquo;{query}&rdquo;.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFocused(false);
                        onOpenModal({
                          type: 'callback',
                          defaultTopic: `Inquiry: ${query}`,
                        });
                      }}
                      className="mt-2 text-[13px] font-semibold text-[#02361c] hover:underline cursor-pointer"
                    >
                      Speak with a counselor for personalized recommendations →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 10 Quick-Filter Category Chips */}
          <div className="mt-7 flex flex-wrap justify-center gap-2 sm:gap-2.5 max-w-[820px]">
            {HERO_DATA.quickChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => onNavigateSection(chip.target)}
                className="px-3.5 sm:px-4 py-2 rounded-full text-[12px] sm:text-[13px] font-medium text-white/95 bg-white/12 hover:bg-[#b88024] border border-white/25 hover:border-[#d4a246] backdrop-blur-sm transition-all cursor-pointer whitespace-nowrap"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Below Hero Tagline H1 */}
      <div className="max-w-[1000px] mx-auto px-4 pt-12 md:pt-16 pb-4 text-center">
        <h1 className="text-[26px] sm:text-[34px] md:text-[42px] font-bold tracking-[-0.02em] leading-[1.2] text-[#011f10]">
          <span className="text-[#02361c] underline decoration-[#b88024]/70 decoration-4 underline-offset-4">
            Master tomorrow&rsquo;s skills
          </span>{' '}
          with India&rsquo;s top upskilling platform.
        </h1>
      </div>
    </section>
  );
}
