import { ArrowRight, Calendar, Clock, UserCheck } from 'lucide-react';
import { MASTERCLASSES, YLP_BANNER } from '../data/siteData';
import type { ModalState } from '../types';
import { SafeImage } from './SafeImage';
import { TopicIcon } from './TopicSvg';

interface PromoAndMasterclassesProps {
  onOpenModal: (modal: ModalState) => void;
  onNavigateSection: (sectionId: string) => void;
}

export function PromoAndMasterclasses({
  onOpenModal,
  onNavigateSection,
}: PromoAndMasterclassesProps) {
  return (
    <>
      {/* IIM Bangalore YLP Promo Banner */}
      <section className="py-10 md:py-14 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-[#011f10] grid grid-cols-1 lg:grid-cols-12 items-center shadow-[0_18px_50px_rgba(2,54,28,0.22)]">
            <SafeImage
              src={YLP_BANNER.bgImage}
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
              fallbackClassName="hidden"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#011f10]/95 via-[#02361c]/82 to-transparent pointer-events-none" />

            {/* Left Copy */}
            <div className="relative z-10 lg:col-span-7 p-8 sm:p-10 md:p-14 text-white">
              <p className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] text-[#e3b864] mb-3">
                Featured Programme · IIM Bangalore
              </p>
              <h2 className="text-[26px] sm:text-[34px] md:text-[40px] font-bold leading-[1.18] tracking-[-0.02em]">
                {YLP_BANNER.title}
              </h2>
              <p className="text-[15px] md:text-[17px] text-white/80 mt-3 max-w-[520px] leading-relaxed">
                {YLP_BANNER.subtitle}
              </p>
              <button
                type="button"
                onClick={() => onNavigateSection('trending-ai')}
                className="mt-7 inline-flex items-center gap-2 bg-gradient-to-r from-[#b88024] to-[#966517] hover:from-[#d4a246] hover:to-[#b88024] text-white text-[14px] md:text-[15px] font-semibold px-7 py-3.5 rounded-full shadow-[0_8px_24px_rgba(184,128,36,0.35)] transition-all cursor-pointer"
              >
                {YLP_BANNER.ctaText}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Image */}
            <div className="relative z-10 lg:col-span-5 h-[240px] sm:h-[300px] lg:h-full min-h-[260px]">
              <SafeImage
                src={YLP_BANNER.image}
                alt="IIM Bangalore Young Leaders Programme"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Free Masterclasses */}
      <section id="masterclasses" className="py-14 md:py-20 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
            <div>
              <p className="text-[12px] md:text-[13px] font-bold uppercase tracking-[0.1em] text-[#666666] mb-2">
                Free Masterclasses
              </p>
              <h2 className="text-[24px] sm:text-[32px] md:text-[38px] font-bold tracking-[-0.02em] leading-[1.2] text-[#131313]">
                Attend <span className="text-[#02361c]">free masterclasses</span> by
                industry experts
              </h2>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenModal({
                  type: 'lead',
                  title: 'Access all free masterclasses',
                  subtitle: 'Get weekly live session alerts from top faculty and industry leaders.',
                  ctaLabel: 'Unlock Calendar',
                  context: 'View All Masterclasses',
                })
              }
              className="self-start sm:self-auto bg-[#131313] hover:bg-[#333333] text-white text-[13px] md:text-[14px] font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer whitespace-nowrap"
            >
              View All Masterclasses
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MASTERCLASSES.map((mc) => (
              <article
                key={mc.id}
                className="rounded-2xl border border-[#e6e6e6] bg-white overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.05)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.1)] transition-all flex flex-col group"
              >
                <div className="relative h-[175px] overflow-hidden bg-neutral-100">
                  <SafeImage
                    src={mc.image}
                    alt={mc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-white/95 text-[#011f10] text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm inline-flex items-center gap-1.5">
                    <TopicIcon topic={`${mc.category} ${mc.title}`} className="w-3.5 h-3.5 text-[#b88024]" />
                    {mc.category}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-[#02361c] text-white text-[11px] font-semibold px-2.5 py-1 rounded-md">
                    {mc.seatsLeft} seats left
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-[12px] font-semibold text-[#666666] mb-2.5">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#02361c]" />
                      {mc.day}, {mc.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#02361c]" />
                      {mc.time}
                    </span>
                  </div>

                  <h3 className="text-[17px] font-bold text-[#131313] leading-snug group-hover:text-[#02361c] transition-colors">
                    {mc.title}
                  </h3>

                  <div className="mt-3.5 flex items-center gap-2 text-[13px] text-[#555555] flex-1">
                    <UserCheck className="w-4 h-4 text-[#9a6b19] shrink-0" />
                    <span>
                      By <strong className="text-[#131313]">{mc.speaker}</strong> ·{' '}
                      {mc.speakerRole}
                    </span>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#f2f2f2] grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenModal({ type: 'masterclass', masterclass: mc })}
                      className="h-[40px] rounded-lg border border-[#333333] text-[#131313] hover:bg-[#131313] hover:text-white text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap px-2"
                    >
                      View Masterclass
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenModal({ type: 'masterclass', masterclass: mc })}
                      className="h-[40px] rounded-lg bg-[#02361c] hover:bg-[#06522c] text-white text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap px-2"
                    >
                      Register now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
