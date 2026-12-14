import { MessageCircle, Phone, CalendarCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface MobileActionBarProps {
  onBookClick: () => void;
}

export function MobileActionBar({ onBookClick }: MobileActionBarProps) {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 shadow-[0_-8px_24px_rgba(16,27,43,0.08)]"
      role="region"
      aria-label="Quick mobile contact actions"
    >
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        <a
          href={BUSINESS_INFO.phoneHref}
          className="py-2.5 px-2 rounded-xl bg-[#F4F6F8] border border-slate-200 text-[#101B2B] font-semibold text-xs flex items-center justify-center gap-1.5"
        >
          <Phone className="w-3.5 h-3.5 text-[#174B82]" />
          <span>Call Now</span>
        </a>

        <a
          href={buildWhatsAppUrl({ service: 'Mobile Quick Enquiry' })}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 px-2 rounded-xl bg-[#D6A64F] text-[#101B2B] font-bold text-xs flex items-center justify-center gap-1.5"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onBookClick}
          className="py-2.5 px-2 rounded-xl bg-[#101B2B] text-white font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <CalendarCheck className="w-3.5 h-3.5 text-[#D6A64F]" />
          <span>Get Quote</span>
        </button>
      </div>
    </div>
  );
}
