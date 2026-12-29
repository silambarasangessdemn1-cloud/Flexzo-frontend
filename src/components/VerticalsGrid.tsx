import { ArrowUpRight } from 'lucide-react';
import { VERTICALS } from '../data/siteData';
import { VerticalSvgIllustration } from './TopicSvg';

interface VerticalsGridProps {
  onNavigateSection: (sectionId: string) => void;
}

export function VerticalsGrid({ onNavigateSection }: VerticalsGridProps) {
  return (
    <section id="verticals" className="py-14 md:py-20 bg-[#f7f9f7]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[680px] mb-8 md:mb-12">
          <p className="text-[12px] md:text-[13px] font-bold uppercase tracking-[0.1em] text-[#526158] mb-2">
            Explore Domains
          </p>
          <h2 className="text-[24px] sm:text-[32px] md:text-[38px] font-bold tracking-[-0.02em] leading-[1.2] text-[#011f10]">
            Choose your <span className="text-[#02361c]">area of interest</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {VERTICALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigateSection(item.targetSection)}
              className="group relative text-left bg-white rounded-2xl border border-[#e2e8e4] hover:border-[#b88024]/50 p-4 sm:p-5 h-[164px] sm:h-[186px] flex flex-col justify-between overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_32px_rgba(2,54,28,0.1)] transition-all duration-300 cursor-pointer"
            >
              {/* Subtle large background number */}
              <span className="pointer-events-none select-none absolute -top-2 right-3 text-[54px] sm:text-[68px] font-extrabold leading-none text-[#eef2ef] group-hover:text-[#b88024]/15 transition-colors">
                {String(idx + 1).padStart(2, '0')}
              </span>

              {/* Top Bespoke Domain SVG (1 per card) */}
              <div className="relative z-10 w-12 h-12 sm:w-13 sm:h-13 rounded-xl flex items-center justify-center bg-[#f7f9f7] border border-[#e2e8e4] group-hover:bg-[#f7f1e3] group-hover:border-[#b88024]/40 group-hover:scale-110 transition-all duration-300 shadow-xs">
                <VerticalSvgIllustration name={item.name} />
              </div>

              {/* Bottom Title & Course Count */}
              <div className="relative z-10">
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <h3 className="text-[14px] sm:text-[16px] font-bold text-[#011f10] leading-snug group-hover:text-[#02361c] transition-colors">
                      {item.shortName}
                    </h3>
                    <p className="text-[11px] sm:text-[12px] font-semibold text-[#526158] mt-0.5">
                      {item.programCount}{' '}
                      {item.programCount === 1 ? 'Course' : 'Courses'}
                    </p>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-[#eef2ef] group-hover:bg-[#02361c] group-hover:text-[#e3b864] flex items-center justify-center text-[#02361c] transition-colors shrink-0">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
