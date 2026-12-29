import { useEffect, useState } from 'react';
import { ChevronsUp, MessageSquareText, X } from 'lucide-react';
import type { ModalState } from '../types';

interface FloatingWidgetsProps {
  onOpenModal: (modal: ModalState) => void;
}

export function FloatingWidgets({ onOpenModal }: FloatingWidgetsProps) {
  const [showTop, setShowTop] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Scroll To Top (Bottom Left) */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed bottom-5 left-5 z-40 w-11 h-11 rounded-full bg-white text-[#131313] border border-[#e6e6e6] shadow-[0_8px_24px_rgba(0,0,0,0.16)] hover:bg-[#131313] hover:text-white flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronsUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating Chat / Callback FAB + Tooltip (Bottom Right) */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        {showTooltip && (
          <div className="relative max-w-[240px] bg-white rounded-2xl border border-[#e6e6e6] shadow-[0_12px_36px_rgba(0,0,0,0.18)] p-3.5 pr-8 text-left">
            <button
              type="button"
              onClick={() => setShowTooltip(false)}
              aria-label="Dismiss tip"
              className="absolute top-2 right-2 w-6 h-6 rounded-full hover:bg-neutral-100 flex items-center justify-center text-[#666666] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenModal({
                  type: 'callback',
                  defaultTopic: 'Flexible Monthly Payment Plans',
                })
              }
              className="text-left cursor-pointer"
            >
              <p className="text-[12px] font-bold text-[#131313] leading-snug">
                Start your degree or diploma with{' '}
                <span className="text-[#02361c]">flexible monthly plans!</span>
              </p>
              <p className="text-[11px] font-semibold text-[#9a6b19] mt-1">
                Talk to our counselor →
              </p>
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() =>
            onOpenModal({
              type: 'callback',
              defaultTopic: 'Instant Career Counseling',
            })
          }
          aria-label="Open callback request"
          className="w-14 h-14 rounded-full bg-[#02361c] hover:bg-[#06522c] text-white shadow-[0_10px_28px_rgba(2,54,28,0.45)] flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
        >
          <MessageSquareText className="w-6 h-6" />
        </button>
      </div>
    </>
  );
}
