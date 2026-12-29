import { PhoneCall } from 'lucide-react';
import { AWARDS, SUPPORT_CARDS } from '../data/siteData';
import type { ModalState } from '../types';
import { SafeImage } from './SafeImage';

interface AwardsAndSupportProps {
  onOpenModal: (modal: ModalState) => void;
}

export function AwardsAndSupport({ onOpenModal }: AwardsAndSupportProps) {
  const doubledAwards = [...AWARDS, ...AWARDS];

  return (
    <>
      {/* Awards & Accomplishments */}
      <section id="awards" className="py-14 md:py-20 bg-white overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
          <p className="text-[12px] md:text-[13px] font-bold uppercase tracking-[0.1em] text-[#666666] mb-2">
            Recognition
          </p>
          <h2 className="text-[24px] sm:text-[32px] md:text-[38px] font-bold tracking-[-0.02em] text-[#131313]">
            Awards &amp; <span className="text-[#02361c]">Accomplishments</span>
          </h2>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="animate-marquee-slow items-stretch gap-5 py-2">
            {doubledAwards.map((award, idx) => (
              <div
                key={`${award.title}-${idx}`}
                className="shrink-0 w-[210px] sm:w-[230px] rounded-2xl border border-[#e6e6e6] bg-[#f9f9f9] p-5 flex flex-col items-center justify-center text-center hover:border-[#02361c]/30 hover:bg-white transition-all"
              >
                <div className="h-14 flex items-center justify-center mb-3">
                  <SafeImage
                    src={award.logo}
                    alt={award.title}
                    objectFit="contain"
                    fallbackText={award.title}
                    className="max-h-12 max-w-[150px] w-auto object-contain"
                    fallbackClassName="h-11 px-3 rounded bg-white text-[#333333]"
                  />
                </div>
                <p className="text-[13px] font-bold text-[#131313] leading-snug">
                  {award.title}
                </p>
                <p className="text-[11px] font-medium text-[#666666] mt-0.5">
                  {award.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* upGrad Learner Support */}
      <section id="support" className="py-14 md:py-20 bg-[#f9f9f9]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-[26px] sm:text-[34px] md:text-[38px] font-bold tracking-[-0.02em] text-[#131313]">
              FLEXZO <span className="text-[#02361c]">Learner Support</span>
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#666666] mt-2">
              Talk to our experts. We are available 7 days a week, 10 AM to 7 PM
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SUPPORT_CARDS.map((card) => (
              <div
                key={card.id}
                className="bg-white rounded-2xl border border-[#e6e6e6] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] hover:border-[#02361c]/40 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-[#f5f5f5] border border-[#e6e6e6] shrink-0 flex items-center justify-center">
                    <SafeImage
                      src={card.flagUrl}
                      alt={card.title}
                      className="w-9 h-9 object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-[#666666]">
                      {card.title}
                    </p>
                    <a
                      href={card.tel}
                      className="text-[20px] sm:text-[22px] font-extrabold text-[#131313] hover:text-[#02361c] transition-colors tabular-nums block mt-0.5"
                    >
                      {card.phone}
                    </a>
                    <p className="text-[12px] text-[#777777] mt-0.5">{card.note}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenModal({
                      type: 'callback',
                      defaultTopic: `Learner Support (${card.title})`,
                    })
                  }
                  className="self-start sm:self-center inline-flex items-center gap-2 bg-[#02361c]/10 hover:bg-[#02361c] text-[#02361c] hover:text-white text-[13px] font-bold px-4 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <PhoneCall className="w-4 h-4" />
                  Call Me
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
