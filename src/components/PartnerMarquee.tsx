import { PARTNER_LOGOS } from '../data/siteData';
import { SafeImage } from './SafeImage';

export function PartnerMarquee() {
  const doubled = [...PARTNER_LOGOS, ...PARTNER_LOGOS];

  return (
    <section className="py-10 md:py-14 bg-white overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 mb-7 text-center">
        <p className="text-[14px] md:text-[16px] font-semibold text-[#666666] tracking-wide uppercase">
          Great universities, top firms
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        {/* Soft edge fades */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="animate-marquee items-center gap-10 md:gap-14 py-2">
          {doubled.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="flex items-center justify-center h-11 md:h-12 px-2 shrink-0 grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            >
              <SafeImage
                src={item.logo}
                alt={item.name}
                objectFit="contain"
                fallbackText={item.name}
                className="max-h-9 md:max-h-10 max-w-[130px] w-auto object-contain"
                fallbackClassName="h-9 px-3 rounded-md bg-neutral-100 text-neutral-600"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
