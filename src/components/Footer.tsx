import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from 'lucide-react';
import { FOOTER_ROWS } from '../data/siteData';
import type { ModalState } from '../types';
import { UpGradLogo } from './Header';

interface FooterProps {
  onOpenModal: (modal: ModalState) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenAdminPage?: () => void;
}

export function Footer({ onOpenModal, onNavigateSection, onOpenAdminPage }: FooterProps) {
  const handleLinkClick = (label: string, url: string) => {
    const low = label.toLowerCase();
    if (low.includes('study in') || low.includes('universities in') || low.includes('masters in')) {
      onNavigateSection('study-abroad');
    } else if (low.includes('contact') || low.includes('grievance') || low.includes('offline')) {
      onOpenModal({ type: 'callback', defaultTopic: label });
    } else if (low.includes('ai') || low.includes('generative') || low.includes('machine learning')) {
      onNavigateSection('trending-ai');
    } else if (low.includes('mba') || low.includes('data') || low.includes('marketing')) {
      onNavigateSection('popular-programs');
    } else if (low.includes('doctor') || low.includes('dba') || low.includes('leader')) {
      onNavigateSection('leadership-roles');
    } else if (url && url.startsWith('http')) {
      onOpenModal({
        type: 'lead',
        title: label,
        subtitle: 'Request complete details, brochures, and upcoming batch dates from our team.',
        ctaLabel: 'Get Info',
        context: `Footer: ${label}`,
      });
    } else {
      onNavigateSection('top');
    }
  };

  return (
    <footer className="bg-[#011f10] text-white/80 pt-14 pb-10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Brand and Socials */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <UpGradLogo light />
            <p className="text-[14px] text-[#e3b864] font-medium mt-2.5 tracking-wide">
              Corporate &amp; Financial Provider
            </p>
            <div className="flex items-center gap-3 mt-5">
              {[
                { label: 'Facebook', Icon: Facebook, href: 'https://www.facebook.com/upGradGlobal/' },
                { label: 'LinkedIn', Icon: Linkedin, href: 'https://www.linkedin.com/company/ueducation/' },
                { label: 'YouTube', Icon: Youtube, href: 'https://www.youtube.com/channel/UC3n6c2q2E8x7e2l5S8N3P1w' },
                { label: 'Instagram', Icon: Instagram, href: 'https://www.instagram.com/upgrad_edu/' },
              ].map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#b88024] text-white flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Link Rows */}
        <div className="divide-y divide-white/10">
          {FOOTER_ROWS.map((row, rIdx) => (
            <div
              key={rIdx}
              className={`py-8 grid grid-cols-1 sm:grid-cols-2 ${
                row.length === 2 ? 'lg:grid-cols-2 max-w-[680px]' : 'lg:grid-cols-4'
              } gap-8`}
            >
              {row.map((col) => (
                <div key={col.name}>
                  <h3 className="text-[13px] font-bold uppercase tracking-wider text-white mb-3.5">
                    {col.name}
                  </h3>
                  <ul className="space-y-2">
                    {col.links.map((link) => (
                      <li key={`${col.name}-${link.label}`}>
                        <button
                          type="button"
                          onClick={() => handleLinkClick(link.label, link.url)}
                          className="text-left text-[13px] text-white/65 hover:text-white transition-colors leading-snug cursor-pointer"
                        >
                          {link.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom Legal */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-white/55">
          <p>© 2015–2026 FLEXZO Corporate & Financial Provider. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'callback', defaultTopic: 'Privacy Policy Inquiry' })}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'callback', defaultTopic: 'Terms & Conditions Inquiry' })}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms of Use
            </button>
            {onOpenAdminPage && (
              <button
                type="button"
                onClick={onOpenAdminPage}
                className="hover:text-[#e3b864] transition-colors cursor-pointer font-semibold"
              >
                Admin
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
