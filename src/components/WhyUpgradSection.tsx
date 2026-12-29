import { ArrowRight } from 'lucide-react';
import { EDGE_STEPS } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface WhyUpgradSectionProps {
  onNavigateSection: (sectionId: string) => void;
}

export function WhyUpgradSection({ onNavigateSection }: WhyUpgradSectionProps) {
  return (
    <section id="why-upgrad" className="py-14 md:py-20 bg-[#f9f9f9]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-[680px] mx-auto mb-10 md:mb-14">
          <p className="text-[12px] md:text-[13px] font-bold uppercase tracking-[0.1em] text-[#666666] mb-2">
            Why FLEXZO
          </p>
          <h2 className="text-[26px] sm:text-[34px] md:text-[42px] font-bold tracking-[-0.02em] leading-[1.2] text-[#131313]">
            What gives us an <span className="text-[#02361c]">edge?</span>
          </h2>
        </div>

        {/* 4 Sticky Stacking Step Cards */}
        <div className="space-y-6 md:space-y-8">
          {EDGE_STEPS.map((step, idx) => (
            <div
              key={step.stepLabel}
              style={{
                backgroundColor: step.bgColor,
                top: `${88 + idx * 18}px`,
              }}
              className="lg:sticky rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.22)] relative"
            >
              {/* Decorative Curved SVG Accent */}
              <svg
                viewBox="0 0 800 400"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -bottom-16 w-[520px] h-[280px] opacity-25"
              >
                <path
                  d="M-40 340 C 160 120, 420 420, 760 60"
                  stroke={step.strokeColor}
                  strokeWidth="36"
                  strokeLinecap="round"
                />
              </svg>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 p-6 sm:p-10 md:p-12">
                {/* Left Content */}
                <div className="lg:col-span-6 text-white">
                  <span
                    style={{ backgroundColor: step.badgeBg }}
                    className="inline-block text-[12px] sm:text-[13px] font-semibold text-white px-3.5 py-1.5 rounded-lg mb-5"
                  >
                    {step.stepLabel}
                  </span>

                  <h3 className="text-[28px] sm:text-[36px] md:text-[42px] font-bold leading-[1.15] tracking-[-0.02em]">
                    <span style={{ color: step.strokeColor }}>
                      {step.titleHighlight}
                    </span>
                    {step.titleRest}
                  </h3>

                  <p
                    style={{ color: step.mutedColor }}
                    className="text-[15px] sm:text-[17px] font-medium mt-3"
                  >
                    {step.subtitle}
                  </p>

                  {/* 2 Metrics */}
                  <div className="mt-8 grid grid-cols-2 gap-6 max-w-[440px]">
                    <div className="border-l-2 pl-4" style={{ borderColor: step.strokeColor }}>
                      <p className="text-[28px] sm:text-[34px] font-extrabold text-white leading-none">
                        {step.stat1Value}
                      </p>
                      <p
                        style={{ color: step.mutedColor }}
                        className="text-[12px] sm:text-[13px] font-medium mt-1.5"
                      >
                        {step.stat1Label}
                      </p>
                    </div>
                    <div className="border-l-2 pl-4" style={{ borderColor: step.strokeColor }}>
                      <p className="text-[28px] sm:text-[34px] font-extrabold text-white leading-none">
                        {step.stat2Value}
                      </p>
                      <p
                        style={{ color: step.mutedColor }}
                        className="text-[12px] sm:text-[13px] font-medium mt-1.5"
                      >
                        {step.stat2Label}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigateSection(step.targetSection)}
                    style={{
                      backgroundColor: step.buttonBg,
                      color: step.buttonText,
                    }}
                    className="mt-8 inline-flex items-center gap-2 text-[14px] font-bold px-6 py-3 rounded-full hover:opacity-90 transition-opacity cursor-pointer shadow-lg"
                  >
                    {step.ctaText}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Right Illustration */}
                <div className="lg:col-span-6 flex items-center justify-center">
                  <div className="w-full max-w-[500px] aspect-[16/11] rounded-2xl overflow-hidden bg-white/10 border border-white/15 shadow-2xl">
                    <SafeImage
                      src={step.image}
                      alt={step.stepLabel}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
