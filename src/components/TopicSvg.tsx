import {
  Award,
  BadgeCheck,
  BarChart3,
  BookOpen,
  Brain,
  Briefcase,
  Code2,
  Cpu,
  Globe,
  GraduationCap,
  KanbanSquare,
  Layers,
  Megaphone,
  Network,
  Plane,
  TrendingUp,
  Users,
} from 'lucide-react';
import type { ComponentType } from 'react';

interface IconProps {
  className?: string;
}

export function getTopicIconComponent(text: string): ComponentType<IconProps> {
  const t = (text || '').toLowerCase();
  if (t.includes('agentic') || t.includes('gen ai') || t.includes('genai') || t.includes('generative')) {
    return Network;
  }
  if (t.includes('quantum') || t.includes('ai-native')) {
    return Cpu;
  }
  if (t.includes('artificial intelligence') || /\bai\b/.test(t)) {
    return Brain;
  }
  if (t.includes('machine learning') || /\bml\b/.test(t)) {
    return Layers;
  }
  if (t.includes('data science') || t.includes('data analysis') || t.includes('analytics')) {
    return BarChart3;
  }
  if (t.includes('doctor') || t.includes('dba') || t.includes('phd') || t.includes('d.prof')) {
    return GraduationCap;
  }
  if (t.includes('study abroad') || t.includes('abroad') || t.includes('global') || t.includes('mps') || t.includes('msc')) {
    return Plane;
  }
  if (t.includes('mba') || t.includes('executive') || t.includes('business') || t.includes('finance')) {
    return Briefcase;
  }
  if (t.includes('marketing') || t.includes('content') || t.includes('brand')) {
    return Megaphone;
  }
  if (t.includes('software') || t.includes('tech') || t.includes('engineer') || t.includes('cto')) {
    return Code2;
  }
  if (t.includes('project')) {
    return KanbanSquare;
  }
  if (t.includes('leadership') || t.includes('management') || t.includes('managerial') || t.includes('ylp')) {
    return Users;
  }
  if (t.includes('education') || t.includes('teach')) {
    return BookOpen;
  }
  if (t.includes('microsoft') || t.includes('certif')) {
    return BadgeCheck;
  }
  if (t.includes('growth') || t.includes('career')) {
    return TrendingUp;
  }
  return Award;
}

export function TopicIcon({
  topic,
  className = 'w-4 h-4',
}: {
  topic: string;
  className?: string;
}) {
  const Icon = getTopicIconComponent(topic);
  return <Icon className={className} />;
}

/**
 * Tailored domain-specific SVG illustrations in the FLEXZO forest green & antique gold palette.
 */
export function VerticalSvgIllustration({ name }: { name: string }) {
  const n = name.toLowerCase();

  if (n.includes('agentic') || n.includes('gen ai')) {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8" aria-hidden="true">
        <circle cx="24" cy="10" r="4" stroke="#02361c" strokeWidth="2.4" fill="#e8f3ed" />
        <circle cx="10" cy="30" r="4" stroke="#b88024" strokeWidth="2.4" fill="#f7f1e3" />
        <circle cx="38" cy="30" r="4" stroke="#b88024" strokeWidth="2.4" fill="#f7f1e3" />
        <circle cx="24" cy="38" r="4" stroke="#02361c" strokeWidth="2.4" fill="#ffffff" />
        <path d="M21 13L13 27M27 13L35 27M14 31L20 36M34 31L28 36M14 30H34" stroke="#02361c" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (n.includes('artificial intelligence')) {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8" aria-hidden="true">
        <rect x="13" y="13" width="22" height="22" rx="5" fill="#e8f3ed" stroke="#02361c" strokeWidth="2.4" />
        <rect x="19" y="19" width="10" height="10" rx="2" fill="#b88024" />
        <path d="M18 7V13M24 7V13M30 7V13M18 35V41M24 35V41M30 35V41M7 18H13M7 24H13M7 30H13M35 18H41M35 24H41M35 30H41" stroke="#02361c" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (n.includes('doctorate')) {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8" aria-hidden="true">
        <path d="M24 10L42 19L24 28L6 19L24 10Z" fill="#e8f3ed" stroke="#02361c" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M14 23V32C14 35 18.5 38 24 38C29.5 38 34 35 34 32V23" stroke="#02361c" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M40 20V33" stroke="#b88024" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="40" cy="34.5" r="2.2" fill="#b88024" />
      </svg>
    );
  }

  if (n.includes('study abroad')) {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8" aria-hidden="true">
        <circle cx="22" cy="25" r="14" fill="#e8f3ed" stroke="#02361c" strokeWidth="2.4" />
        <ellipse cx="22" cy="25" rx="6.5" ry="14" stroke="#02361c" strokeWidth="2" />
        <path d="M8.5 25H35.5" stroke="#02361c" strokeWidth="2" />
        <path d="M11 16C18 11 30 9 39 11" stroke="#b88024" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3 3" />
        <path d="M36 7L42 11.5L35 14" stroke="#b88024" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (n.includes('data science')) {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8" aria-hidden="true">
        <rect x="8" y="27" width="7" height="13" rx="2" fill="#f7f1e3" stroke="#b88024" strokeWidth="2.2" />
        <rect x="20.5" y="20" width="7" height="20" rx="2" fill="#e8f3ed" stroke="#02361c" strokeWidth="2.2" />
        <rect x="33" y="13" width="7" height="27" rx="2" fill="#02361c" />
        <path d="M10 21L21 13L30 16L39 7" stroke="#b88024" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="39" cy="7" r="2.2" fill="#b88024" />
      </svg>
    );
  }

  if (n.includes('mba')) {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8" aria-hidden="true">
        <rect x="7" y="15" width="34" height="24" rx="4" fill="#e8f3ed" stroke="#02361c" strokeWidth="2.4" />
        <path d="M17 15V12C17 10.343 18.343 9 20 9H28C29.657 9 31 10.343 31 12V15" stroke="#02361c" strokeWidth="2.4" />
        <path d="M7 24C14 27 34 27 41 24" stroke="#b88024" strokeWidth="2.2" />
        <rect x="21" y="23" width="6" height="5" rx="1" fill="#b88024" />
      </svg>
    );
  }

  if (n.includes('machine learning')) {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8" aria-hidden="true">
        <path d="M24 8L40 16L24 24L8 16L24 8Z" fill="#e8f3ed" stroke="#02361c" strokeWidth="2.3" strokeLinejoin="round" />
        <path d="M8 24L24 32L40 24" stroke="#b88024" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 32L24 40L40 32" stroke="#02361c" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (n.includes('marketing')) {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8" aria-hidden="true">
        <path d="M10 20V28H15L29 36V12L15 20H10Z" fill="#e8f3ed" stroke="#02361c" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M16 28L19 38" stroke="#02361c" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M35 18C37.5 20 39 22 39 24C39 26 37.5 28 35 30" stroke="#b88024" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M38 13C41.5 16 43.5 19.5 43.5 24C43.5 28.5 41.5 32 38 35" stroke="#02361c" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (n.includes('software') || n.includes('tech')) {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8" aria-hidden="true">
        <rect x="6" y="10" width="36" height="28" rx="4" fill="#f7f9f7" stroke="#02361c" strokeWidth="2.4" />
        <path d="M6 18H42" stroke="#02361c" strokeWidth="2" />
        <circle cx="12" cy="14" r="1.5" fill="#b88024" />
        <circle cx="17" cy="14" r="1.5" fill="#02361c" />
        <path d="M19 24L14 28L19 32M29 24L34 28L29 32M26 23L22 33" stroke="#b88024" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (n.includes('management') && !n.includes('project')) {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8" aria-hidden="true">
        <circle cx="24" cy="13" r="5" fill="#f7f1e3" stroke="#b88024" strokeWidth="2.4" />
        <circle cx="12" cy="34" r="4.5" fill="#e8f3ed" stroke="#02361c" strokeWidth="2.3" />
        <circle cx="24" cy="34" r="4.5" fill="#e8f3ed" stroke="#02361c" strokeWidth="2.3" />
        <circle cx="36" cy="34" r="4.5" fill="#e8f3ed" stroke="#02361c" strokeWidth="2.3" />
        <path d="M24 18V25M12 29V25H36V29M24 25V29" stroke="#02361c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (n.includes('project')) {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8" aria-hidden="true">
        <rect x="7" y="9" width="34" height="30" rx="4" fill="#f7f9f7" stroke="#02361c" strokeWidth="2.4" />
        <rect x="12" y="15" width="7" height="18" rx="2" fill="#e8f3ed" stroke="#02361c" strokeWidth="2" />
        <rect x="21.5" y="15" width="7" height="13" rx="2" fill="#f7f1e3" stroke="#b88024" strokeWidth="2" />
        <rect x="31" y="15" width="5" height="9" rx="1.5" fill="#02361c" />
      </svg>
    );
  }

  if (n.includes('education')) {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8" aria-hidden="true">
        <path d="M24 14C20 11 13 10 7 12V36C13 34 20 35 24 38C28 35 35 34 41 36V12C35 10 28 11 24 14Z" fill="#e8f3ed" stroke="#02361c" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M24 14V38" stroke="#b88024" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M12 19H19M12 24H19M29 19H36M29 24H36" stroke="#02361c" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  return <Globe className="w-7 h-7 text-[#02361c]" />;
}
