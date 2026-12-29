import { useRef } from 'react';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
} from 'lucide-react';
import type { ModalState, Program, ProgramCarouselSection } from '../types';
import { SafeImage } from './SafeImage';
import { TopicIcon } from './TopicSvg';

interface ProgramCarouselProps {
  section: ProgramCarouselSection;
  onOpenModal: (modal: ModalState) => void;
  bgClassName?: string;
}

function formatDuration(raw: string): string {
  if (!raw) return '';
  if (/^\d+$/.test(raw.trim())) {
    const n = Number(raw.trim());
    return `${n} ${n === 1 ? 'Month' : 'Months'}`;
  }
  return raw;
}

function ProgramCard({
  program,
  onOpenModal,
}: {
  program: Program;
  onOpenModal: (modal: ModalState) => void;
}) {
  const durationLabel = formatDuration(program.duration);

  return (
    <article className="snap-start shrink-0 w-[290px] sm:w-[310px] md:w-[324px] rounded-2xl bg-white border border-[#e6e6e6] shadow-[0_6px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.12)] transition-all duration-300 flex flex-col overflow-hidden group">
      {/* Campus / Course Visual */}
      <div className="relative h-[160px] w-full overflow-hidden bg-neutral-100">
        <SafeImage
          src={program.backgroundImageUrl}
          alt={program.universityName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

        {/* Tag Badge */}
        {program.programTag && (
          <span className="absolute top-3 left-3 bg-[#02361c] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
            {program.programTag}
          </span>
        )}

        {/* Domain SVG Badge (1 per card) */}
        <span
          className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-white/95 text-[#02361c] border border-[#e6d5a9]/70 shadow-md flex items-center justify-center"
          title={program.category || program.programType}
        >
          <TopicIcon topic={`${program.name} ${program.category || ''}`} className="w-4 h-4 text-[#b88024]" />
        </span>

        {/* University Logo Pill */}
        {program.universityLogo && (
          <div className="absolute bottom-3 left-3 bg-white rounded-lg px-2.5 py-1.5 shadow-md max-w-[165px] h-[36px] flex items-center justify-center">
            <SafeImage
              src={program.universityLogo}
              alt={program.universityName}
              objectFit="contain"
              fallbackText={program.universityName}
              className="max-h-[22px] w-auto max-w-[140px] object-contain"
              fallbackClassName="h-[22px] px-1 bg-transparent text-[#333333]"
            />
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        <p className="text-[12px] font-semibold text-[#666666] mb-1.5 truncate">
          {program.universityName}
        </p>

        <h3 className="text-[16px] font-bold text-[#131313] leading-[1.35] line-clamp-2 min-h-[44px] group-hover:text-[#02361c] transition-colors">
          {program.name}
        </h3>

        {/* Highlight Banner */}
        {program.programHighlight && (
          <div className="mt-3 inline-flex items-center gap-1.5 bg-[#f7f1e3] text-[#9a6b19] text-[12px] font-semibold px-2.5 py-1 rounded-md self-start">
            <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{program.programHighlight}</span>
          </div>
        )}

        {/* Meta Info */}
        <div className="mt-3.5 pt-3.5 border-t border-[#f2f2f2] space-y-2 text-[13px] text-[#555555] flex-1">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#02361c] shrink-0" />
            <span className="truncate">
              {program.pointers[0]?.label || program.programType}
            </span>
          </div>
          {(durationLabel || program.pointers[1]?.label) && (
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#666666] shrink-0" />
              <span className="truncate">
                {durationLabel || program.pointers[1]?.label}
              </span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onOpenModal({ type: 'program', program })}
            className="h-[40px] rounded-lg border border-[#333333] text-[#131313] hover:bg-[#131313] hover:text-white text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap px-2"
          >
            {program.primaryCtaText || 'View Program'}
          </button>
          <button
            type="button"
            onClick={() => onOpenModal({ type: 'syllabus', program })}
            className="h-[40px] rounded-lg bg-[#02361c] hover:bg-[#06522c] text-white text-[13px] font-semibold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap px-2"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            <span>{program.secondaryCtaText || 'Syllabus'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProgramCarousel({
  section,
  onOpenModal,
  bgClassName = 'bg-white',
}: ProgramCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const offset = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === 'left' ? -offset : offset,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id={section.id}
      className={`relative py-14 md:py-20 overflow-hidden ${
        section.isDark ? 'bg-[#011f10] text-white' : bgClassName
      }`}
    >
      {section.isDark && section.bgImage && (
        <>
          <SafeImage
            src={section.bgImage}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
            fallbackClassName="hidden"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#011f10]/85 via-[#02361c]/70 to-[#011f10]/92 pointer-events-none" />
        </>
      )}

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex items-end justify-between gap-4 mb-8 md:mb-10">
          <div>
            {section.preTitle && (
              <p
                className={`text-[12px] md:text-[13px] font-bold uppercase tracking-[0.1em] mb-2 ${
                  section.isDark ? 'text-[#d4a246]' : 'text-[#666666]'
                }`}
              >
                {section.preTitle}
              </p>
            )}
            <h2
              className={`text-[24px] sm:text-[30px] md:text-[38px] font-bold tracking-[-0.02em] leading-[1.2] ${
                section.isDark ? 'text-white' : 'text-[#131313]'
              }`}
            >
              {section.titlePrefix}
              <span className={section.isDark ? 'text-[#e3b864]' : 'text-[#02361c]'}>
                {section.titleHighlight}
              </span>
            </h2>
          </div>

          {/* Desktop Controls */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByAmount('left')}
              aria-label={`Scroll ${section.titleHighlight} left`}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                section.isDark
                  ? 'border-white/30 text-white hover:bg-white hover:text-[#131313]'
                  : 'border-[#d4d4d4] text-[#333333] hover:bg-[#131313] hover:text-white hover:border-[#131313]'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount('right')}
              aria-label={`Scroll ${section.titleHighlight} right`}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                section.isDark
                  ? 'border-white/30 text-white hover:bg-white hover:text-[#131313]'
                  : 'border-[#d4d4d4] text-[#333333] hover:bg-[#131313] hover:text-white hover:border-[#131313]'
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel */}
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {section.programs.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              onOpenModal={onOpenModal}
            />
          ))}
        </div>

        {/* Footer subtle CTA */}
        <div className="mt-5 flex justify-end sm:hidden">
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            className={`text-[13px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
              section.isDark ? 'text-white' : 'text-[#02361c]'
            }`}
          >
            Swipe for more <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
