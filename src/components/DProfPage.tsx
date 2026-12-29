import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  FileText,
  Info,
  MapPin,
  MessageCircle,
  Send,
  Upload,
} from 'lucide-react';
import { submitDProfForm } from '../lib/submissionsStore';
import type { ModalState } from '../types';

interface DProfPageProps {
  onBackHome: () => void;
  onOpenModal?: (modal: ModalState) => void;
}

const AREAS_OF_RECOGNITION = [
  'Business administration',
  'Entrepreneurship',
  'Corporate governance',
  'International trade',
  'Education and academic leadership',
  'IT and digital transformation',
  'Artificial intelligence and innovation',
  'Healthcare management',
  'Engineering and technology',
  'Banking, finance and investment',
  'Human resources',
  'Marketing and brand management',
  'Real estate and development',
  'Hospitality and tourism',
  'Logistics and supply chains',
  'Sustainability',
  'Humanitarian services',
  "Women's empowerment",
  'Media and communications',
  'Arts and culture',
  'Construction and project management',
  'Sales and business development',
  'Manufacturing',
  'Public administration',
  'Philanthropy and social enterprise',
];

const NOMINATION_STEPS = [
  {
    num: '01',
    title: 'Request the form',
    desc: 'Contact FLEXZO on WhatsApp or complete the nomination form below. Choose your proposed field of recognition.',
  },
  {
    num: '02',
    title: 'Submit by 5 January 2027',
    desc: 'Send your completed form and supporting documents through the designated channel. FLEXZO will check your application for completeness.',
  },
  {
    num: '03',
    title: 'University review',
    desc: 'EPSRU Smart University evaluates your profile and may request an interview or additional evidence. You will receive the decision and next steps.',
  },
  {
    num: '04',
    title: 'Confirm your place after approval',
    desc: 'Review the written fees, concessions and package inclusions. Complete payment and registration for 31 January 2027 at Dubai Silicon Oasis.',
  },
];

const CHECKLIST_ITEMS = [
  'Completed nomination form, current CV, passport copy and recent photograph',
  'Relevant qualifications, experience letters or business licence, where applicable',
  'Evidence of impact, such as awards, project results, publications or media coverage',
  'Optional references, LinkedIn profile or professional website',
];

export function DProfPage({ onBackHome }: DProfPageProps) {
  const [selectedArea, setSelectedArea] = useState(AREAS_OF_RECOGNITION[0]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [experience, setExperience] = useState('5–10 years');
  const [currentRole, setCurrentRole] = useState('');
  const [organization, setOrganization] = useState('');
  const [achievement, setAchievement] = useState('');
  const [profileUrl, setProfileUrl] = useState('');
  const [checkedDocs, setCheckedDocs] = useState<boolean[]>([false, false, false, false]);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSelectArea = (area: string) => {
    setSelectedArea(area);
    const el = document.getElementById('dprof-application-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleToggleDoc = (idx: number) => {
    setCheckedDocs((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).map((f) => f.name);
    if (files.length > 0) {
      setUploadedFiles((prev) => Array.from(new Set([...prev, ...files])).slice(0, 6));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid WhatsApp / mobile number.');
      return;
    }
    if (!currentRole.trim()) {
      setError('Please enter your current role or designation.');
      return;
    }
    if (achievement.trim().length < 20) {
      setError('Please describe at least one key achievement (minimum 20 characters).');
      return;
    }
    if (!agreed) {
      setError('Please confirm that you understand the award status and review process.');
      return;
    }
    setError('');
    setSubmitting(true);
    const code =
      submittedRef ||
      `DPF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    try {
      const result = await submitDProfForm({
        referenceId: code,
        fullName,
        email,
        phone,
        age,
        experience,
        currentRole,
        organization,
        selectedArea,
        achievement,
        profileUrl,
        checkedDocs,
        uploadedFiles,
      });
      setSubmittedRef(result.item.referenceId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit your nomination.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hello FLEXZO, I am submitting a D.Prof. nomination profile.\nName: ${fullName || '[Your Name]'}\nRole: ${currentRole || '[Current Role]'}\nArea: ${selectedArea}\nAchievement: ${achievement || '[Key Achievement]'}`
  );

  return (
    <div className="min-h-screen bg-[#faf9f5] text-[#1f2b24] pt-[84px] md:pt-[96px]">
      {/* Top Breadcrumb Bar */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-4 flex items-center justify-between gap-4 flex-wrap">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#02361c] hover:text-[#b88024] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            type="button"
            onClick={() =>
              document
                .getElementById('dprof-application-form')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white bg-[#02361c] hover:bg-[#06522c] px-4 py-2 rounded-full transition-colors cursor-pointer"
          >
            Apply Now <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[28px] overflow-hidden bg-gradient-to-br from-[#081b3d] via-[#072135] to-[#011f10] text-white shadow-[0_24px_60px_rgba(8,27,61,0.28)]">
          <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#b88024]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#02361c]/60 blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-7 sm:p-10 md:p-14">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#e3b864] mb-4">
                FLEXZO &nbsp;/&nbsp; Applicant &amp; Nominee Guide
              </p>

              <h1 className="font-serif-hero font-bold text-[32px] sm:text-[42px] md:text-[52px] leading-[1.12] tracking-[-0.02em] text-white">
                Doctorate of Professional Recognition{' '}
                <span className="text-[#e3b864]">(D.Prof.)</span>
              </h1>

              <p className="mt-4 text-[16px] sm:text-[18px] font-semibold text-white/90">
                EPSRU Smart University &nbsp;/&nbsp; Delaware, USA
              </p>

              <p className="mt-2 font-serif-hero italic text-[17px] sm:text-[20px] text-[#f0d08a]">
                Your next chapter. A new title. A lasting legacy.
              </p>

              {/* Key Dates Strip */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#f7f1e3] text-[#081b3d] rounded-2xl p-5 shadow-lg">
                <div className="border-b sm:border-b-0 sm:border-r border-[#d9cca8] pb-3 sm:pb-0 sm:pr-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#9a6b19]">
                    Applications Close
                  </p>
                  <p className="font-serif-hero font-bold text-[22px] sm:text-[26px] mt-0.5 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#b88024] shrink-0" />
                    5 January 2027
                  </p>
                </div>
                <div className="sm:pl-2">
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#9a6b19]">
                    Dubai Conferment
                  </p>
                  <p className="font-serif-hero font-bold text-[22px] sm:text-[26px] mt-0.5 flex items-center gap-2">
                    <Award className="w-5 h-5 text-[#b88024] shrink-0" />
                    31 January 2027
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2.5 text-[14px] text-white/85">
                <MapPin className="w-4 h-4 text-[#e3b864] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Venue:</strong> Dubai Silicon Oasis
                  (DSO), Dubai, UAE &nbsp;·&nbsp; Complimentary preliminary profile
                  assessment available.
                </span>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('dprof-application-form')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center gap-2 bg-[#b88024] hover:bg-[#d4a246] text-white text-[14px] sm:text-[15px] font-bold px-7 py-3.5 rounded-full shadow-[0_8px_24px_rgba(184,128,36,0.38)] transition-all cursor-pointer"
                >
                  Start Application Form
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={`https://wa.me/971585977487?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-[14px] font-semibold px-6 py-3.5 rounded-full transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#e3b864]" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Right Bespoke FLEXZO D.Prof. Poster Card (replaces GloMont poster) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[390px] rounded-2xl overflow-hidden border-2 border-[#d4a246]/55 shadow-[0_24px_60px_rgba(0,0,0,0.45)] bg-white text-[#081b3d]">
                {/* Top Cream Header with FLEXZO Logo */}
                <div className="bg-gradient-to-b from-white to-[#faf8f2] px-6 pt-6 pb-4 text-center border-b border-[#e6d5a9]">
                  <img
                    src="/assets/aistudio/b9275b18-5667-468c-8668-890d35b28873_1c2a9cc6.png"
                    alt="FLEXZO Corporate & Financial Provider"
                    className="h-12 w-auto object-contain mx-auto block"
                  />
                  <p className="mt-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#9a6b19]">
                    Introduces
                  </p>
                  <p className="font-serif-hero font-bold text-[19px] leading-tight text-[#081b3d] mt-1">
                    Doctorate of Professional Recognition (D.Prof.)
                  </p>
                </div>

                {/* Middle Navy & Gold Crest Banner */}
                <div className="relative bg-gradient-to-br from-[#081b3d] via-[#062b18] to-[#02361c] px-6 py-6 text-white text-center overflow-hidden">
                  <div className="pointer-events-none absolute -right-10 -top-10 w-36 h-36 rounded-full bg-[#b88024]/25 blur-2xl" />
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-[#b88024]/20 border border-[#e3b864]/60 flex items-center justify-center mb-3">
                      <Award className="w-9 h-9 text-[#e3b864]" />
                    </div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#e3b864]">
                      Dream Bigger With A
                    </p>
                    <p className="font-serif-hero font-bold text-[32px] text-[#f0d08a] leading-tight">
                      &lsquo;Dr&rsquo; Title
                    </p>
                    <p className="text-[12px] text-white/80 mt-1">
                      EPSRU Smart University · Delaware, USA
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 grid grid-cols-2 gap-2.5 text-left">
                    <div className="rounded-xl bg-white/10 border border-white/15 px-3 py-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#e3b864]">
                        Date
                      </p>
                      <p className="text-[12.5px] font-bold text-white mt-0.5">
                        31st Jan 2027
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/10 border border-white/15 px-3 py-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#e3b864]">
                        Venue
                      </p>
                      <p className="text-[12.5px] font-bold text-white mt-0.5">
                        DSO Dubai, UAE
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Highlights & Limited Slots */}
                <div className="bg-[#f7f1e3] px-6 py-5 space-y-2 text-[12.5px] font-medium text-[#1f2b24]">
                  {[
                    'Stand out with a prestigious title',
                    'Boost professional appeal & credibility',
                    'Earn international recognition & respect',
                    'Network with outstanding achievers',
                  ].map((pt) => (
                    <div key={pt} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b88024] shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                  <div className="pt-3 flex items-center justify-between border-t border-[#e0d2ad]">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#02361c]">
                      Limited Slots Available
                    </span>
                    <span className="text-[11px] font-bold text-[#9a6b19]">
                      Closes 5 Jan 2027
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid: Info + Sticky Application Form */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Guide Content (PDF Pages 2 & 3) */}
          <div className="lg:col-span-6 space-y-8">
            {/* Who Can Apply */}
            <div className="bg-white rounded-3xl border border-[#e2e8e4] p-6 sm:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.04)]">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9a6b19] mb-2">
                Eligibility
              </p>
              <h2 className="font-serif-hero font-bold text-[26px] sm:text-[30px] text-[#081b3d]">
                Who can apply?
              </h2>
              <p className="mt-3 text-[15px] text-[#404e45] leading-relaxed">
                This programme recognises professional contributions through a review of
                your career and achievements. Founders, executives, educators,
                specialists, public servants and community leaders may submit a profile
                for consideration.
              </p>

              <div className="mt-6 pt-5 border-t border-[#edf1ee]">
                <h3 className="font-serif-hero font-bold text-[20px] text-[#081b3d]">
                  Suggested eligibility
                </h3>
                <p className="mt-2 text-[14px] sm:text-[15px] text-[#404e45] leading-relaxed">
                  Applicants should be at least <strong>28 years old</strong>, preferably
                  with <strong>5 to 10 years</strong> of relevant experience. Include
                  evidence of leadership, innovation or service. The university reviews
                  exceptional profiles individually and makes the final decision.
                </p>
              </div>

              <div className="mt-6 rounded-2xl bg-[#f3f6fa] border border-[#dce4ef] p-5">
                <h4 className="text-[14px] font-bold text-[#081b3d] mb-1.5">
                  How to describe your contribution
                </h4>
                <p className="text-[13px] sm:text-[14px] text-[#3a4a5e] leading-relaxed">
                  Explain what you led, who benefited and what changed. For example, a
                  training director could include completion figures before and after a
                  course redesign, supported by an annual report.
                </p>
              </div>
            </div>

            {/* 25 Areas of Recognition */}
            <div className="bg-white rounded-3xl border border-[#e2e8e4] p-6 sm:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.04)]">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9a6b19] mb-2">
                Select Your Field
              </p>
              <h2 className="font-serif-hero font-bold text-[24px] sm:text-[28px] text-[#081b3d]">
                Choose an area of recognition
              </h2>
              <p className="mt-2 text-[14px] text-[#526158]">
                Click any field below to select it directly in your nomination form. The
                university confirms the final area and wording of the award.
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {AREAS_OF_RECOGNITION.map((area, idx) => {
                  const isSelected = selectedArea === area;
                  return (
                    <button
                      key={area}
                      type="button"
                      onClick={() => handleSelectArea(area)}
                      className={`text-left px-3 py-2.5 rounded-xl text-[13px] font-medium flex items-center gap-2.5 border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#02361c] text-white border-[#02361c] shadow-sm'
                          : 'bg-[#faf9f5] text-[#1f2b24] border-[#e8ebe9] hover:border-[#b88024]'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-bold tabular-nums shrink-0 ${
                          isSelected ? 'text-[#e3b864]' : 'text-[#b88024]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="leading-snug">{area}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4-Step Nomination Process */}
            <div className="bg-white rounded-3xl border border-[#e2e8e4] p-6 sm:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.04)]">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9a6b19] mb-2">
                Process
              </p>
              <h2 className="font-serif-hero font-bold text-[24px] sm:text-[28px] text-[#081b3d] mb-6">
                How to submit your nomination
              </h2>

              <div className="space-y-5">
                {NOMINATION_STEPS.map((step) => (
                  <div key={step.num} className="flex items-start gap-4">
                    <span className="font-serif-hero font-bold text-[22px] text-[#b88024] leading-none pt-0.5 tabular-nums w-8 shrink-0">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-bold text-[#081b3d]">
                        {step.title}
                      </h3>
                      <p className="text-[13px] sm:text-[14px] text-[#526158] mt-1 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ceremony & Award Status Disclaimer */}
            <div className="bg-white rounded-3xl border border-[#e2e8e4] p-6 sm:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.04)] space-y-5">
              <div>
                <h3 className="font-serif-hero font-bold text-[20px] text-[#081b3d]">
                  Ceremony and publicity
                </h3>
                <p className="mt-2 text-[14px] text-[#526158] leading-relaxed">
                  Ask which items your package covers, including the gown, certificate,
                  medal, photography and guest seats. FEDA Economist features are subject
                  to editorial approval.
                </p>
              </div>

              <div className="rounded-2xl bg-[#f7f1e3] border border-[#e6d5a9] p-5 flex items-start gap-3">
                <Info className="w-5 h-5 text-[#9a6b19] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[14px] font-bold text-[#7a5416]">
                    Award status and title use
                  </h4>
                  <p className="mt-1 text-[13px] text-[#594115] leading-relaxed">
                    This profile-based recognition is not an earned academic doctorate.
                    Before payment, confirm the award wording and permitted title use with
                    EPSRU Smart University at{' '}
                    <span className="font-semibold">epsr.university</span>. Local rules
                    on title use also apply.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Application Form */}
          <div
            id="dprof-application-form"
            className="lg:col-span-6 lg:sticky lg:top-[96px]"
          >
            <div className="bg-white rounded-3xl border-2 border-[#02361c]/15 p-6 sm:p-8 md:p-9 shadow-[0_18px_50px_rgba(2,54,28,0.12)]">
              {submittedRef ? (
                <div className="text-center py-6">
                  <div className="w-16 h-16 rounded-full bg-[#e8f3ed] flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-9 h-9 text-[#02361c]" />
                  </div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#9a6b19]">
                    Nomination Received
                  </p>
                  <h2 className="font-serif-hero font-bold text-[26px] text-[#081b3d] mt-1">
                    Thank you, {fullName.split(' ')[0]}!
                  </h2>
                  <p className="text-[14px] text-[#526158] mt-2 leading-relaxed max-w-[420px] mx-auto">
                    Your preliminary D.Prof. profile has been submitted for review by
                    FLEXZO &amp; EPSRU Smart University.
                  </p>

                  <div className="mt-6 rounded-2xl bg-[#faf9f5] border border-[#e2e8e4] p-5 text-left space-y-2.5 text-[13px]">
                    <div className="flex justify-between gap-3">
                      <span className="text-[#526158]">Reference ID</span>
                      <span className="font-bold text-[#081b3d] tabular-nums">
                        {submittedRef}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-[#526158]">Area of Recognition</span>
                      <span className="font-bold text-[#02361c] text-right">
                        {selectedArea}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-[#526158]">Dubai Conferment</span>
                      <span className="font-bold text-[#081b3d]">31 January 2027</span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-[#526158]">Checklist Ready</span>
                      <span className="font-bold text-[#9a6b19]">
                        {checkedDocs.filter(Boolean).length} / 4 items
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a
                      href={`https://wa.me/971585977487?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 h-12 rounded-full bg-[#02361c] hover:bg-[#06522c] text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#e3b864]" />
                      Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="h-12 px-6 rounded-full border border-[#d4d4d4] text-[14px] font-semibold text-[#1f2b24] hover:bg-[#f5f5f5] cursor-pointer"
                    >
                      Edit Application
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#9a6b19] bg-[#f7f1e3] px-3 py-1 rounded-full">
                      <FileText className="w-3.5 h-3.5" />
                      D.Prof. Nomination Form
                    </span>
                    <span className="text-[12px] font-bold text-[#02361c]">
                      Closes 5 Jan 2027
                    </span>
                  </div>

                  <h2 className="font-serif-hero font-bold text-[24px] sm:text-[28px] text-[#081b3d] leading-snug">
                    Submit your profile for preliminary assessment
                  </h2>
                  <p className="text-[13px] text-[#526158] mt-1.5">
                    Send your name, current role, proposed field and one achievement you
                    would like EPSRU Smart University to consider.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="dprof-name"
                          className="block text-[12px] font-bold text-[#081b3d] mb-1"
                        >
                          Full Name *
                        </label>
                        <input
                          id="dprof-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Rajesh Nair"
                          className="w-full h-11 px-3.5 rounded-xl border border-[#cfd8d2] text-[14px] focus:outline-none focus:border-[#02361c] focus:ring-2 focus:ring-[#02361c]/15"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="dprof-email"
                          className="block text-[12px] font-bold text-[#081b3d] mb-1"
                        >
                          Email Address *
                        </label>
                        <input
                          id="dprof-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full h-11 px-3.5 rounded-xl border border-[#cfd8d2] text-[14px] focus:outline-none focus:border-[#02361c] focus:ring-2 focus:ring-[#02361c]/15"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="dprof-phone"
                          className="block text-[12px] font-bold text-[#081b3d] mb-1"
                        >
                          WhatsApp / Mobile Number *
                        </label>
                        <input
                          id="dprof-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+971 58 597 7487"
                          className="w-full h-11 px-3.5 rounded-xl border border-[#cfd8d2] text-[14px] focus:outline-none focus:border-[#02361c] focus:ring-2 focus:ring-[#02361c]/15"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="dprof-age"
                          className="block text-[12px] font-bold text-[#081b3d] mb-1"
                        >
                          Age (28+)
                        </label>
                        <input
                          id="dprof-age"
                          type="number"
                          min={18}
                          max={99}
                          value={age}
                          onChange={(e) => setAge(e.target.value)}
                          placeholder="e.g. 38"
                          className="w-full h-11 px-3.5 rounded-xl border border-[#cfd8d2] text-[14px] focus:outline-none focus:border-[#02361c] focus:ring-2 focus:ring-[#02361c]/15"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="dprof-role"
                          className="block text-[12px] font-bold text-[#081b3d] mb-1"
                        >
                          Current Role / Title *
                        </label>
                        <input
                          id="dprof-role"
                          type="text"
                          value={currentRole}
                          onChange={(e) => setCurrentRole(e.target.value)}
                          placeholder="e.g. Founder & Director"
                          className="w-full h-11 px-3.5 rounded-xl border border-[#cfd8d2] text-[14px] focus:outline-none focus:border-[#02361c] focus:ring-2 focus:ring-[#02361c]/15"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="dprof-org"
                          className="block text-[12px] font-bold text-[#081b3d] mb-1"
                        >
                          Organization
                        </label>
                        <input
                          id="dprof-org"
                          type="text"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="Company or Institution"
                          className="w-full h-11 px-3.5 rounded-xl border border-[#cfd8d2] text-[14px] focus:outline-none focus:border-[#02361c] focus:ring-2 focus:ring-[#02361c]/15"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="dprof-area"
                          className="block text-[12px] font-bold text-[#081b3d] mb-1"
                        >
                          Area of Recognition *
                        </label>
                        <select
                          id="dprof-area"
                          value={selectedArea}
                          onChange={(e) => setSelectedArea(e.target.value)}
                          className="w-full h-11 px-3 rounded-xl border border-[#cfd8d2] bg-white text-[13px] font-medium focus:outline-none focus:border-[#02361c] focus:ring-2 focus:ring-[#02361c]/15"
                        >
                          {AREAS_OF_RECOGNITION.map((area, idx) => (
                            <option key={area} value={area}>
                              {String(idx + 1).padStart(2, '0')} — {area}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="dprof-exp"
                          className="block text-[12px] font-bold text-[#081b3d] mb-1"
                        >
                          Years of Experience
                        </label>
                        <select
                          id="dprof-exp"
                          value={experience}
                          onChange={(e) => setExperience(e.target.value)}
                          className="w-full h-11 px-3 rounded-xl border border-[#cfd8d2] bg-white text-[13px] font-medium focus:outline-none focus:border-[#02361c] focus:ring-2 focus:ring-[#02361c]/15"
                        >
                          <option value="Under 5 years">Under 5 years</option>
                          <option value="5–10 years">5–10 years</option>
                          <option value="10–15 years">10–15 years</option>
                          <option value="15–20 years">15–20 years</option>
                          <option value="20+ years">20+ years</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="dprof-achievement"
                        className="block text-[12px] font-bold text-[#081b3d] mb-1"
                      >
                        Key Achievement / Contribution *
                      </label>
                      <textarea
                        id="dprof-achievement"
                        rows={4}
                        value={achievement}
                        onChange={(e) => setAchievement(e.target.value)}
                        placeholder="Explain what you led, who benefited and what changed (e.g., measurable outcomes, awards, or publications)."
                        className="w-full p-3.5 rounded-xl border border-[#cfd8d2] text-[14px] focus:outline-none focus:border-[#02361c] focus:ring-2 focus:ring-[#02361c]/15 resize-y"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="dprof-link"
                        className="block text-[12px] font-bold text-[#081b3d] mb-1"
                      >
                        LinkedIn Profile / Website (Optional)
                      </label>
                      <input
                        id="dprof-link"
                        type="url"
                        value={profileUrl}
                        onChange={(e) => setProfileUrl(e.target.value)}
                        placeholder="https://linkedin.com/in/your-profile"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#cfd8d2] text-[14px] focus:outline-none focus:border-[#02361c] focus:ring-2 focus:ring-[#02361c]/15"
                      />
                    </div>

                    {/* Document Checklist */}
                    <div className="pt-2">
                      <p className="text-[12px] font-bold text-[#081b3d] flex items-center gap-1.5 mb-2.5">
                        <ClipboardCheck className="w-4 h-4 text-[#b88024]" />
                        Document checklist (tick what you have ready)
                      </p>
                      <div className="space-y-2 bg-[#faf9f5] border border-[#e6e9e7] rounded-2xl p-4">
                        {CHECKLIST_ITEMS.map((item, idx) => (
                          <label
                            key={item}
                            className="flex items-start gap-2.5 text-[12.5px] text-[#33423a] cursor-pointer leading-snug"
                          >
                            <input
                              type="checkbox"
                              checked={checkedDocs[idx]}
                              onChange={() => handleToggleDoc(idx)}
                              className="mt-0.5 w-4 h-4 accent-[#02361c] rounded shrink-0 cursor-pointer"
                            />
                            <span>{item}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Optional Upload Supporting Docs */}
                    <div>
                      <label className="flex items-center justify-center gap-2 border border-dashed border-[#b88024]/60 bg-[#fdfaf2] hover:bg-[#f7f1e3] rounded-xl py-3 px-4 text-[13px] font-semibold text-[#7a5416] transition-colors cursor-pointer">
                        <Upload className="w-4 h-4" />
                        <span>Attach CV / Supporting Evidence (optional)</span>
                        <input
                          type="file"
                          multiple
                          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                      </label>
                      {uploadedFiles.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {uploadedFiles.map((fn) => (
                            <span
                              key={fn}
                              className="text-[11px] font-medium bg-[#eef2ef] text-[#02361c] px-2.5 py-1 rounded-md"
                            >
                              {fn}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <label className="flex items-start gap-2.5 text-[12px] text-[#526158] cursor-pointer leading-snug pt-1">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-[#02361c] shrink-0 cursor-pointer"
                      />
                      <span>
                        I understand this profile-based recognition is reviewed by EPSRU
                        Smart University and is not an earned academic doctorate.
                      </span>
                    </label>

                    {error && (
                      <p className="text-[12.5px] font-semibold text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-xl">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full h-12 sm:h-[52px] rounded-full bg-[#02361c] hover:bg-[#06522c] disabled:opacity-60 text-white text-[15px] font-bold inline-flex items-center justify-center gap-2 shadow-[0_10px_28px_rgba(2,54,28,0.28)] transition-all cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Send className="w-4 h-4 text-[#e3b864]" />
                      {submitting ? 'Submitting Nomination...' : 'Submit Nomination Application'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom FLEXZO Contact Strip */}
      <section className="bg-[#081b3d] text-white py-8">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#e3b864]">
              FLEXZO &nbsp;/&nbsp; Tap a number to chat on WhatsApp
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-[17px] font-bold">
              <a
                href="https://wa.me/971585977487"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#e3b864] transition-colors inline-flex items-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4 text-[#e3b864]" />
                +971 58 597 7487
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#e3b864] hover:text-white transition-colors cursor-pointer"
          >
            Back to FLEXZO Home
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
