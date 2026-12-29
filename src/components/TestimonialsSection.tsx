import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';
import type { ModalState } from '../types';
import { SafeImage } from './SafeImage';

interface TestimonialsSectionProps {
  onOpenModal: (modal: ModalState) => void;
}

export function TestimonialsSection({ onOpenModal }: TestimonialsSectionProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const featured = TESTIMONIALS[selectedIdx];

  const scrollTrack = (dir: 'left' | 'right') => {
    trackRef.current?.scrollBy({
      left: dir === 'left' ? -300 : 300,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="testimonials"
      className="py-16 md:py-24 bg-[#042414] text-white overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[12px] md:text-[13px] font-bold uppercase tracking-[0.1em] text-[#d4a246] mb-2">
              Learner Stories
            </p>
            <h2 className="text-[26px] sm:text-[34px] md:text-[40px] font-bold tracking-[-0.02em] leading-[1.2]">
              Hear from our <span className="text-[#e3b864]">graduates first-hand</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenModal({
                type: 'lead',
                title: 'Connect with an FLEXZO alumnus',
                subtitle: 'Get honest insights about career transitions, curriculum rigor, and ROI.',
                ctaLabel: 'Talk to our alumni',
                context: 'Alumni Connect',
              })
            }
            className="self-start md:self-auto bg-[#b88024] hover:bg-[#d4a246] text-white text-[14px] font-semibold px-6 py-3 rounded-full shadow-[0_8px_24px_rgba(184,128,36,0.35)] transition-colors cursor-pointer whitespace-nowrap"
          >
            Talk to our alumni
          </button>
        </div>

        {/* Featured Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center bg-[#06331c] rounded-3xl p-5 sm:p-8 border border-[#d4a246]/25">
          {/* Left Copy */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <Quote className="w-10 h-10 text-[#d4a246] mb-4" />
              <p className="text-[20px] sm:text-[24px] md:text-[26px] font-semibold text-white leading-[1.4]">
                &ldquo;{featured.description}&rdquo;
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-[18px] font-bold text-white">{featured.name}</h3>
                <p className="text-[13px] sm:text-[14px] text-white/70 mt-0.5">
                  {featured.designation}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal({ type: 'video', testimonial: featured })}
                className="self-start sm:self-auto inline-flex items-center gap-2 text-[13px] font-semibold text-white bg-white/10 hover:bg-[#b88024] px-4 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current" />
                {featured.videoText}
              </button>
            </div>
          </div>

          {/* Right Video Thumbnail */}
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'video', testimonial: featured })}
              className="group relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-black block cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#d4a246]"
              aria-label={`Play video testimonial from ${featured.name}`}
            >
              <SafeImage
                key={featured.thumbnail}
                src={featured.thumbnail}
                alt={featured.name}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 md:w-[72px] md:h-[72px] rounded-full bg-[#b88024] group-hover:bg-[#d4a246] group-hover:scale-110 transition-all duration-300 flex items-center justify-center shadow-[0_12px_36px_rgba(0,0,0,0.45)] border-2 border-white/80">
                  <Play className="w-7 h-7 text-white fill-white ml-1" />
                </span>
              </div>
              <span className="absolute bottom-4 left-4 text-[12px] font-semibold text-white/95 bg-black/55 backdrop-blur-sm px-3 py-1 rounded-full">
                {featured.videoText}
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Alumni Carousel */}
        <div className="mt-8 relative">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[13px] font-semibold text-white/60">
              Select a graduate story ({selectedIdx + 1}/{TESTIMONIALS.length})
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTrack('left')}
                aria-label="Scroll testimonials left"
                className="w-9 h-9 rounded-full border border-white/25 hover:bg-white hover:text-[#131313] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack('right')}
                aria-label="Scroll testimonials right"
                className="w-9 h-9 rounded-full border border-white/25 hover:bg-white hover:text-[#131313] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            className="flex gap-3.5 overflow-x-auto no-scrollbar pb-2"
          >
            {TESTIMONIALS.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`shrink-0 w-[190px] sm:w-[210px] rounded-xl overflow-hidden text-left transition-all cursor-pointer border-2 ${
                    active
                      ? 'border-[#d4a246] bg-[#0a4526] scale-[1.02]'
                      : 'border-white/10 bg-[#06331c] opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="h-[112px] w-full overflow-hidden bg-black relative">
                    <SafeImage
                      src={item.thumbnail}
                      alt={item.name}
                      className="w-full h-full object-cover object-top"
                    />
                    {active && (
                      <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#b88024] flex items-center justify-center">
                        <Play className="w-3 h-3 text-white fill-white ml-0.5" />
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="text-[13px] font-bold text-white truncate">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-white/65 truncate mt-0.5">
                      {item.designation}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
