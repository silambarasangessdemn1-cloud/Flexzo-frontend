import { useEffect, useState, type FormEvent } from 'react';
import {
  Award,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  PhoneCall,
  UserCheck,
  X,
} from 'lucide-react';
import { submitCallbackForm } from '../lib/submissionsStore';
import type { LeadCategory, ModalState } from '../types';
import { SafeImage } from './SafeImage';

interface ModalsProps {
  modal: ModalState;
  onClose: () => void;
  onOpenModal: (modal: ModalState) => void;
}

function toYouTubeEmbedUrl(url: string): string {
  if (!url) return '';
  const watchMatch = url.match(/[?&]v=([^&]+)/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}?autoplay=1&rel=0`;
  const shortMatch = url.match(/youtu\.be\/([^?&]+)/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}?autoplay=1&rel=0`;
  return url;
}

function LeadForm({
  category,
  ctaLabel,
  context,
  onSuccess,
}: {
  category: LeadCategory;
  ctaLabel: string;
  context?: string;
  onSuccess: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid phone number.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await submitCallbackForm({
        category,
        name,
        email,
        phone: `+971 ${phone.trim()}`,
        context,
      });
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5 mt-5" noValidate>
      {context && (
        <p className="text-[12px] font-semibold text-[#9a6b19] bg-[#f7f1e3] px-3 py-1.5 rounded-lg inline-block">
          {context}
        </p>
      )}
      <div>
        <label className="block text-[12px] font-semibold text-[#333333] mb-1">
          Full Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Aarav Sharma"
          className="w-full h-11 px-3.5 rounded-xl border border-[#d4d4d4] text-[14px] text-[#131313] focus:outline-none focus:border-[#02361c] focus:ring-2 focus:ring-[#02361c]/15"
        />
      </div>
      <div>
        <label className="block text-[12px] font-semibold text-[#333333] mb-1">
          Email Address
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full h-11 px-3.5 rounded-xl border border-[#d4d4d4] text-[14px] text-[#131313] focus:outline-none focus:border-[#02361c] focus:ring-2 focus:ring-[#02361c]/15"
        />
      </div>
      <div>
        <label className="block text-[12px] font-semibold text-[#333333] mb-1">
          Mobile Number
        </label>
        <div className="flex">
          <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-[#d4d4d4] bg-[#f5f5f5] text-[13px] font-semibold text-[#333333]">
            +971
          </span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="58 597 7487"
            className="w-full h-11 px-3.5 rounded-r-xl border border-[#d4d4d4] text-[14px] text-[#131313] focus:outline-none focus:border-[#02361c] focus:ring-2 focus:ring-[#02361c]/15"
          />
        </div>
      </div>

      {error && (
        <p className="text-[12px] font-semibold text-[#02361c]">{error}</p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full h-12 rounded-full bg-[#02361c] hover:bg-[#06522c] disabled:opacity-60 text-white text-[14px] font-bold shadow-[0_6px_20px_rgba(2,54,28,0.3)] transition-colors cursor-pointer disabled:cursor-not-allowed"
      >
        {submitting ? 'Submitting...' : ctaLabel}
      </button>
      <p className="text-[11px] text-[#777777] text-center">
        By continuing, you agree to receive counseling updates via phone, email, or WhatsApp.
      </p>
    </form>
  );
}

export function Modals({ modal, onClose, onOpenModal }: ModalsProps) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
  }, [modal]);

  useEffect(() => {
    if (modal.type === 'none') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [modal.type, onClose]);

  if (modal.type === 'none') return null;

  const isVideo = modal.type === 'video';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full animate-modal-in rounded-2xl shadow-2xl overflow-hidden ${
          isVideo ? 'max-w-[820px] bg-black' : 'max-w-[540px] bg-white'
        }`}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className={`absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            isVideo
              ? 'bg-black/60 text-white hover:bg-[#02361c]'
              : 'bg-white/90 text-[#333333] hover:bg-neutral-100 shadow-sm border border-[#e6e6e6]'
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video Testimonial Modal */}
        {modal.type === 'video' && (
          <div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={toYouTubeEmbedUrl(modal.testimonial.videoSrc)}
                title={modal.testimonial.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
            <div className="p-5 bg-[#011f10] text-white">
              <h3 className="text-[18px] font-bold">{modal.testimonial.name}</h3>
              <p className="text-[13px] text-white/70">{modal.testimonial.designation}</p>
            </div>
          </div>
        )}

        {/* Program Details Modal */}
        {modal.type === 'program' && (
          <div className="max-h-[90vh] overflow-y-auto">
            <div className="relative h-[190px] w-full bg-neutral-900">
              <SafeImage
                src={modal.program.backgroundImageUrl}
                alt={modal.program.universityName}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-4 left-5 right-12">
                <p className="text-[12px] font-semibold text-white/85">
                  {modal.program.universityName}
                </p>
                <h3 className="text-[20px] font-bold text-white leading-snug mt-0.5">
                  {modal.program.name}
                </h3>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold bg-[#f5f5f5] text-[#333333] px-3 py-1.5 rounded-lg">
                  <Award className="w-3.5 h-3.5 text-[#02361c]" />
                  {modal.program.programType}
                </span>
                {modal.program.duration && (
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold bg-[#f5f5f5] text-[#333333] px-3 py-1.5 rounded-lg">
                    <Clock className="w-3.5 h-3.5 text-[#02361c]" />
                    {/^\d+$/.test(modal.program.duration)
                      ? `${modal.program.duration} Months`
                      : modal.program.duration}
                  </span>
                )}
                {modal.program.programHighlight && (
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold bg-[#f7f1e3] text-[#9a6b19] px-3 py-1.5 rounded-lg">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    {modal.program.programHighlight}
                  </span>
                )}
              </div>

              {modal.program.qualification && (
                <div className="mb-4 p-3.5 rounded-xl bg-[#f9f9f9] border border-[#e6e6e6]">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#666666]">
                    Eligibility
                  </p>
                  <p className="text-[13px] font-medium text-[#131313] mt-0.5">
                    {modal.program.qualification}
                  </p>
                </div>
              )}

              {modal.program.pointers.length > 0 && (
                <div className="mb-6">
                  <p className="text-[13px] font-bold text-[#131313] mb-2">
                    Program Highlights
                  </p>
                  <ul className="space-y-1.5">
                    {modal.program.pointers.map((pt) => (
                      <li
                        key={pt.label}
                        className="flex items-center gap-2 text-[13px] text-[#555555]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#9a6b19] shrink-0" />
                        <span>{pt.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'syllabus', program: modal.program })}
                  className="h-11 rounded-full bg-[#02361c] hover:bg-[#06522c] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download Syllabus
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenModal({
                      type: 'callback',
                      defaultTopic: modal.program.name,
                    })
                  }
                  className="h-11 rounded-full border border-[#333333] text-[#131313] hover:bg-[#131313] hover:text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  Talk to Advisor
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Syllabus Modal */}
        {modal.type === 'syllabus' && (
          <div className="p-6 sm:p-7">
            {submitted ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-14 h-14 text-[#9a6b19] mx-auto mb-3" />
                <h3 className="text-[20px] font-bold text-[#131313]">
                  Syllabus is ready!
                </h3>
                <p className="text-[14px] text-[#666666] mt-1.5">
                  We&rsquo;ve sent the brochure for <strong>{modal.program.name}</strong> to your inbox.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 px-7 py-2.5 rounded-full bg-[#131313] text-white text-[14px] font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#02361c]">
                  Download Brochure
                </p>
                <h3 className="text-[20px] font-bold text-[#131313] mt-1 pr-8 leading-snug">
                  {modal.program.name}
                </h3>
                <p className="text-[13px] text-[#666666] mt-1">
                  Enter your details to receive the complete curriculum, fee structure, and cohort schedule.
                </p>
                <LeadForm
                  category="syllabus"
                  ctaLabel="Get Syllabus PDF"
                  context={`${modal.program.name} (${modal.program.universityName})`}
                  onSuccess={() => setSubmitted(true)}
                />
              </>
            )}
          </div>
        )}

        {/* Masterclass Registration Modal */}
        {modal.type === 'masterclass' && (
          <div className="p-6 sm:p-7">
            {submitted ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-14 h-14 text-[#9a6b19] mx-auto mb-3" />
                <h3 className="text-[20px] font-bold text-[#131313]">
                  Seat Confirmed!
                </h3>
                <p className="text-[14px] text-[#666666] mt-1.5">
                  You&rsquo;re registered for <strong>{modal.masterclass.title}</strong> on{' '}
                  {modal.masterclass.day}, {modal.masterclass.date} at {modal.masterclass.time}.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 px-7 py-2.5 rounded-full bg-[#131313] text-white text-[14px] font-semibold cursor-pointer"
                >
                  Awesome
                </button>
              </div>
            ) : (
              <>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#02361c] bg-[#02361c]/10 px-2.5 py-1 rounded-md">
                  Free Live Masterclass
                </span>
                <h3 className="text-[20px] font-bold text-[#131313] mt-2 pr-8 leading-snug">
                  {modal.masterclass.title}
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-3 text-[12px] font-semibold text-[#555555]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#02361c]" />
                    {modal.masterclass.day}, {modal.masterclass.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#02361c]" />
                    {modal.masterclass.time}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-[#9a6b19]" />
                    {modal.masterclass.speaker}
                  </span>
                </div>
                <LeadForm
                  category="masterclass"
                  ctaLabel="Reserve My Free Seat"
                  context={modal.masterclass.title}
                  onSuccess={() => setSubmitted(true)}
                />
              </>
            )}
          </div>
        )}

        {/* General Lead / Sign Up Modal */}
        {modal.type === 'lead' && (
          <div className="p-6 sm:p-7">
            {submitted ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-14 h-14 text-[#9a6b19] mx-auto mb-3" />
                <h3 className="text-[20px] font-bold text-[#131313]">
                  Thank you for connecting!
                </h3>
                <p className="text-[14px] text-[#666666] mt-1.5">
                  Our team has received your request and will reach out shortly.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 px-7 py-2.5 rounded-full bg-[#131313] text-white text-[14px] font-semibold cursor-pointer"
                >
                  Back to Home
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-[22px] font-bold text-[#131313] pr-8 leading-snug">
                  {modal.title}
                </h3>
                <p className="text-[14px] text-[#666666] mt-1.5">{modal.subtitle}</p>
                <LeadForm
                  category="lead"
                  ctaLabel={modal.ctaLabel}
                  context={modal.context || modal.title}
                  onSuccess={() => setSubmitted(true)}
                />
              </>
            )}
          </div>
        )}

        {/* Callback Request Modal */}
        {modal.type === 'callback' && (
          <div className="p-6 sm:p-7">
            {submitted ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-14 h-14 text-[#9a6b19] mx-auto mb-3" />
                <h3 className="text-[20px] font-bold text-[#131313]">
                  Callback Scheduled!
                </h3>
                <p className="text-[14px] text-[#666666] mt-1.5">
                  An FLEXZO career advisor will call you back within 15 minutes during working hours (10 AM – 7 PM IST).
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 px-7 py-2.5 rounded-full bg-[#131313] text-white text-[14px] font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#02361c] uppercase tracking-wider">
                  <PhoneCall className="w-3.5 h-3.5" /> Request a Call Back
                </div>
                <h3 className="text-[22px] font-bold text-[#131313] mt-1 pr-8 leading-snug">
                  Speak with our Career Experts
                </h3>
                <p className="text-[13px] text-[#666666] mt-1">
                  Get free 1-on-1 guidance on course selection, scholarships, and flexible monthly payment plans.
                </p>
                <LeadForm
                  category="callback"
                  ctaLabel="Request Free Callback"
                  context={modal.defaultTopic}
                  onSuccess={() => setSubmitted(true)}
                />
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
