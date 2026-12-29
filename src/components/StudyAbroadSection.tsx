import { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  GraduationCap,
} from 'lucide-react';
import { STUDY_ABROAD_COUNTRIES } from '../data/siteData';
import type { ModalState } from '../types';
import { SafeImage } from './SafeImage';
import { TopicIcon } from './TopicSvg';

interface StudyAbroadSectionProps {
  onOpenModal: (modal: ModalState) => void;
}

function svgToDataUri(svgMarkup: string): string {
  if (!svgMarkup || !svgMarkup.trim().startsWith('<svg')) return '';
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
}

export function StudyAbroadSection({ onOpenModal }: StudyAbroadSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = STUDY_ABROAD_COUNTRIES.length;
  const activeCountry = STUDY_ABROAD_COUNTRIES[activeIndex];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const counterText = `${String(activeIndex + 1).padStart(2, '0')}/${total}`;

  return (
    <section id="study-abroad" className="py-14 md:py-20 bg-[#f9f9f9]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
          <div>
            <p className="text-[12px] md:text-[13px] font-bold uppercase tracking-[0.1em] text-[#666666] mb-2">
              Study Abroad
            </p>
            <h2 className="text-[24px] sm:text-[32px] md:text-[38px] font-bold tracking-[-0.02em] leading-[1.2] text-[#131313]">
              Study in <span className="text-[#02361c]">{activeCountry.name}</span> for
              Indian Students
            </h2>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() =>
                onOpenModal({
                  type: 'callback',
                  defaultTopic: `Study in ${activeCountry.name}`,
                })
              }
              className="text-[14px] font-semibold text-[#02361c] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              Explore programs <ArrowRight className="w-4 h-4" />
            </button>
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-[14px] font-bold text-[#333333] tabular-nums mr-1">
                {counterText}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous country"
                className="w-9 h-9 rounded-full border border-[#d4d4d4] bg-white hover:bg-[#131313] hover:text-white hover:border-[#131313] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next country"
                className="w-9 h-9 rounded-full border border-[#d4d4d4] bg-white hover:bg-[#131313] hover:text-white hover:border-[#131313] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Country Pills */}
        <div className="flex lg:hidden gap-2 overflow-x-auto no-scrollbar pb-4 mb-2">
          {STUDY_ABROAD_COUNTRIES.map((country, idx) => {
            const flagUri = svgToDataUri(country.flagSvg);
            const active = idx === activeIndex;
            return (
              <button
                key={country.name}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[13px] font-semibold border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#131313] text-white border-[#131313]'
                    : 'bg-white text-[#333333] border-[#e6e6e6]'
                }`}
              >
                {flagUri && (
                  <img
                    src={flagUri}
                    alt=""
                    className="w-4 h-3 rounded-[2px] object-cover shrink-0"
                  />
                )}
                {country.name}
              </button>
            );
          })}
        </div>

        {/* Desktop Interactive Vertical Country Selector + Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Country Strips (Left) */}
          <div className="hidden lg:flex lg:col-span-3 flex-col gap-1.5">
            {STUDY_ABROAD_COUNTRIES.map((country, idx) => {
              const flagUri = svgToDataUri(country.flagSvg);
              const isActive = idx === activeIndex;
              return (
                <button
                  key={country.name}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-left transition-all border cursor-pointer ${
                    isActive
                      ? 'bg-[#131313] text-white border-[#131313] shadow-md translate-x-1'
                      : 'bg-white text-[#333333] border-[#e6e6e6] hover:border-[#02361c]/40 hover:bg-white'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    {flagUri && (
                      <img
                        src={flagUri}
                        alt=""
                        className="w-6 h-4 rounded-[3px] object-cover shrink-0 shadow-sm"
                      />
                    )}
                    <span className="text-[14px] font-semibold truncate">
                      {country.name}
                    </span>
                  </span>
                  <span
                    className={`text-[11px] font-bold tabular-nums ${
                      isActive ? 'text-[#e3b864]' : 'text-[#839188]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Hero Country Banner + 2 University Cards */}
          <div className="lg:col-span-9 relative rounded-3xl overflow-hidden min-h-[430px] md:min-h-[490px] bg-[#131313] flex flex-col justify-end p-4 sm:p-6 md:p-8 shadow-[0_16px_48px_rgba(0,0,0,0.12)]">
            <SafeImage
              key={activeCountry.image}
              src={activeCountry.image}
              alt={`Study in ${activeCountry.name}`}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15" />

            {/* Country Label Overlay */}
            <div className="relative z-10 flex items-center justify-between mb-auto pt-1">
              <div className="inline-flex items-center gap-2.5 bg-white/95 backdrop-blur-sm text-[#131313] px-3.5 py-1.5 rounded-full shadow-md">
                {svgToDataUri(activeCountry.flagSvg) && (
                  <img
                    src={svgToDataUri(activeCountry.flagSvg)}
                    alt=""
                    className="w-5 h-3.5 rounded-[2px] object-cover"
                  />
                )}
                <span className="text-[13px] font-bold">{activeCountry.name}</span>
              </div>
              <span className="sm:hidden text-xs font-bold text-white bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full tabular-nums">
                {counterText}
              </span>
            </div>

            {/* 2 Floating University Cards */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              {activeCountry.programs.map((prog) => (
                <div
                  key={prog.programName}
                  className="bg-white rounded-2xl p-4 sm:p-5 shadow-xl border border-white/80 flex flex-col justify-between group hover:-translate-y-0.5 transition-transform"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="h-9 max-w-[140px] flex items-center">
                        <SafeImage
                          src={prog.universityLogo}
                          alt={prog.universityName}
                          objectFit="contain"
                          fallbackText={prog.universityName}
                          className="max-h-8 w-auto max-w-[130px] object-contain"
                          fallbackClassName="h-8 px-2 bg-neutral-100 rounded text-[#333333]"
                        />
                      </div>
                      <span className="text-[11px] font-semibold text-[#9a6b19] bg-[#f7f1e3] px-2.5 py-1 rounded-md shrink-0 inline-flex items-center gap-1">
                        <TopicIcon topic={`${prog.programName} ${prog.programType}`} className="w-3 h-3" />
                        {prog.programType}
                      </span>
                    </div>

                    <p className="text-[12px] font-semibold text-[#666666]">
                      {prog.universityName}
                    </p>
                    <h3 className="text-[16px] font-bold text-[#131313] leading-snug mt-0.5">
                      {prog.programName}
                    </h3>

                    {prog.pillsDescription && (
                      <p className="text-[12px] text-[#555555] mt-2 line-clamp-2">
                        {prog.pillsDescription}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#f2f2f2] flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#666666]">
                      <Clock className="w-3.5 h-3.5" />
                      {prog.programDuration}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenModal({
                          type: 'callback',
                          defaultTopic: `${prog.programName} (${prog.universityName})`,
                        })
                      }
                      className="text-[13px] font-semibold text-[#02361c] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      Get Details <GraduationCap className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4-Column KPI Strip */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {activeCountry.usps.slice(0, 4).map((usp, idx) => (
            <div
              key={`${activeCountry.name}-${usp.subHeading}-${idx}`}
              className="bg-white rounded-2xl border border-[#e6e6e6] p-4 sm:p-5 text-center shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
            >
              <p className="text-[22px] sm:text-[26px] font-extrabold text-[#131313] tracking-[-0.02em]">
                {usp.heading}
              </p>
              <p className="text-[12px] sm:text-[13px] font-medium text-[#666666] mt-1">
                {usp.subHeading}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
