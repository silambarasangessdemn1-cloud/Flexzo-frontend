export interface ProgramPointer {
  icon: string;
  label: string;
}

export interface Program {
  id: string;
  name: string;
  universityName: string;
  programType: string;
  duration: string;
  qualification: string;
  uspTagline: string;
  programTag: string;
  programHighlight: string;
  backgroundImageUrl: string;
  universityLogo: string;
  isDualLogo: boolean;
  primaryCtaText: string;
  secondaryCtaText: string;
  syllabusLink: string;
  redirectUrl: string;
  pointers: ProgramPointer[];
  category?: string;
}

export interface ProgramCarouselSection {
  id: string;
  preTitle: string;
  titlePrefix: string;
  titleHighlight: string;
  isDark: boolean;
  bgImage: string;
  programs: Program[];
}

export interface PartnerLogo {
  name: string;
  logo: string;
}

export interface StudyAbroadProgram {
  programName: string;
  universityName: string;
  backgroundImage: string;
  universityLogo: string;
  programType: string;
  programDuration: string;
  programUrl: string;
  pillsDescription: string;
}

export interface StudyAbroadUsp {
  heading: string;
  subHeading: string;
}

export interface StudyAbroadCountry {
  name: string;
  image: string;
  imageMobile: string;
  flagSvg: string;
  usps: StudyAbroadUsp[];
  programs: StudyAbroadProgram[];
}

export interface VerticalItem {
  id: string;
  name: string;
  shortName: string;
  programCount: number;
  icon: string;
  hoverIcon: string;
  url: string;
  accentColor: string;
  targetSection: string;
}

export interface TestimonialItem {
  name: string;
  designation: string;
  description: string;
  thumbnail: string;
  videoSrc: string;
  videoText: string;
}

export interface InstructorItem {
  name: string;
  role: string;
  bio: string;
  photo: string;
  companyName: string;
  companyLogo: string;
  profileLink: string;
  socialLinkType: string;
  socialLinkLabel: string;
}

export interface EdgeStep {
  stepLabel: string;
  titleHighlight: string;
  titleRest: string;
  subtitle: string;
  stat1Value: string;
  stat1Label: string;
  stat2Value: string;
  stat2Label: string;
  ctaText: string;
  bgColor: string;
  badgeBg: string;
  strokeColor: string;
  buttonBg: string;
  buttonText: string;
  mutedColor: string;
  image: string;
  targetSection: string;
}

export interface AwardItem {
  title: string;
  subtitle: string;
  logo: string;
}

export interface MasterclassItem {
  id: string;
  title: string;
  day: string;
  date: string;
  time: string;
  speaker: string;
  speakerRole: string;
  image: string;
  category: string;
  seatsLeft: number;
}

export interface FooterLink {
  label: string;
  url: string;
}

export interface FooterColumn {
  name: string;
  links: FooterLink[];
}

export interface MegaMenuDomain {
  id: string;
  label: string;
  courses: {
    title: string;
    university: string;
    type: string;
    duration: string;
    logo?: string;
    tag?: string;
  }[];
  skills: string[];
}

export type ModalState =
  | { type: 'none' }
  | { type: 'program'; program: Program }
  | { type: 'lead'; title: string; subtitle: string; ctaLabel: string; context?: string }
  | { type: 'syllabus'; program: Program }
  | { type: 'video'; testimonial: TestimonialItem }
  | { type: 'masterclass'; masterclass: MasterclassItem }
  | { type: 'callback'; defaultTopic?: string };

export type LeadCategory = 'callback' | 'syllabus' | 'masterclass' | 'lead';

export type SubmissionStatus = 'New' | 'Contacted' | 'In Review' | 'Approved' | 'Archived';

export interface CallbackSubmission {
  id: string;
  category: LeadCategory;
  name: string;
  email: string;
  phone: string;
  context?: string;
  status: SubmissionStatus;
  submittedAt: string;
}

export interface DProfSubmission {
  id: string;
  referenceId: string;
  fullName: string;
  email: string;
  phone: string;
  age?: string;
  experience: string;
  currentRole: string;
  organization?: string;
  selectedArea: string;
  achievement: string;
  profileUrl?: string;
  checkedDocs: boolean[];
  uploadedFiles: string[];
  status: SubmissionStatus;
  submittedAt: string;
}
