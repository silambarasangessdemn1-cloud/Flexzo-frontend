import { useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GraduationCap,
} from 'lucide-react';
import { INSTRUCTORS } from '../data/siteData';
import { SafeImage } from './SafeImage';

export function InstructorsSection() {
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({});
  const trackRef = useRef<HTMLDivElement>(null);

  const toggleBio = (name: string) => {
    setExpandedMap((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const scroll = (dir: 'left' | 'right') => {
    trackRef.current?.scrollBy({
      left: dir === 'left' ? -340 : 340,
      behavior: 'smooth',
    });
  };

  return (
    <section id="instructors" className="py-14 md:py-20 bg-white overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
          <div>
            <p className="text-[12px] md:text-[13px] font-bold uppercase tracking-[0.1em] text-[#666666] mb-2">
              Learn From The Best
            </p>
            <h2 className="text-[24px] sm:text-[32px] md:text-[38px] font-bold tracking-[-0.02em] leading-[1.2] text-[#131313]">
              Master your craft with{' '}
              <span className="text-[#02361c]">renowned faculty</span>
            </h2>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="inline-flex items-center gap-2 bg-[#f5f5f5] border border-[#e6e6e6] px-4 py-2 rounded-full">
              <GraduationCap className="w-4 h-4 text-[#02361c]" />
              <span className="text-[13px] font-bold text-[#131313]">
                {INSTRUCTORS.length} Featured Instructors
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll('left')}
                aria-label="Scroll instructors left"
                className="w-10 h-10 rounded-full border border-[#d4d4d4] hover:bg-[#131313] hover:text-white hover:border-[#131313] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scroll('right')}
                aria-label="Scroll instructors right"
                className="w-10 h-10 rounded-full border border-[#d4d4d4] hover:bg-[#131313] hover:text-white hover:border-[#131313] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Tab Label */}
        <div className="border-b border-[#e6e6e6] mb-7">
          <span className="inline-block pb-3 border-b-2 border-[#02361c] text-[15px] font-bold text-[#02361c]">
            Instructors
          </span>
        </div>

        {/* Faculty Carousel */}
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {INSTRUCTORS.map((inst) => {
            const expanded = !!expandedMap[inst.name];
            return (
              <article
                key={inst.name}
                className="snap-start shrink-0 w-[285px] sm:w-[310px] rounded-2xl bg-white border border-[#e6e6e6] shadow-[0_6px_24px_rgba(0,0,0,0.05)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.1)] transition-all p-5 flex flex-col"
              >
                <div className="flex items-center gap-4">
                  <div className="w-[72px] h-[72px] rounded-2xl overflow-hidden bg-neutral-100 shrink-0 border border-[#e6e6e6]">
                    <SafeImage
                      src={inst.photo}
                      alt={inst.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[16px] font-bold text-[#131313] leading-snug truncate">
                      {inst.name}
                    </h3>
                    <p className="text-[12px] font-medium text-[#666666] mt-0.5 line-clamp-2">
                      {inst.role}
                    </p>
                  </div>
                </div>

                {/* Company Logo */}
                <div className="mt-4 h-9 flex items-center">
                  <SafeImage
                    src={inst.companyLogo}
                    alt={inst.companyName}
                    objectFit="contain"
                    fallbackText={inst.companyName}
                    className="max-h-7 max-w-[140px] w-auto object-contain"
                    fallbackClassName="h-7 px-2 bg-[#f5f5f5] rounded text-[#333333]"
                  />
                </div>

                {/* Bio */}
                <div className="mt-3 pt-3 border-t border-[#f2f2f2] flex-1">
                  <p
                    className={`text-[13px] text-[#555555] leading-relaxed ${
                      expanded ? '' : 'line-clamp-3'
                    }`}
                  >
                    {inst.bio}
                  </p>
                  {inst.bio.length > 110 && (
                    <button
                      type="button"
                      onClick={() => toggleBio(inst.name)}
                      className="mt-1.5 text-[12px] font-semibold text-[#02361c] hover:underline cursor-pointer"
                    >
                      {expanded ? 'Show Less' : 'Read More'}
                    </button>
                  )}
                </div>

                {/* Social Link */}
                {inst.profileLink && (
                  <a
                    href={inst.profileLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 pt-3 border-t border-[#f2f2f2] inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0a66c2] hover:underline"
                  >
                    <span>{inst.socialLinkLabel || 'View Profile'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
