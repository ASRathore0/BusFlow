import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface MobileActionBarProps {
  onBookClick: () => void;
}

export function MobileActionBar({ onBookClick }: MobileActionBarProps) {
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const updateVisibility = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      if (currentY <= 80) {
        setVisible(true);
        lastScrollY.current = currentY;
      } else if (delta > 8 && currentY > 120) {
        // Scrolling down -> hide
        setVisible(false);
        lastScrollY.current = currentY;
      } else if (delta < -6) {
        // Scrolling up -> show
        setVisible(true);
        lastScrollY.current = currentY;
      }

      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        window.requestAnimationFrame(updateVisibility);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="fixed bottom-4 inset-x-0 z-40 md:hidden px-4 pointer-events-none"
      role="region"
      aria-label="Quick mobile contact actions"
    >
      <motion.nav
        initial={false}
        animate={
          visible
            ? { y: 0, opacity: 1, scale: 1 }
            : { y: 96, opacity: 0, scale: 0.96 }
        }
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto max-w-sm w-full rounded-2xl bg-[#101B2B]/92 backdrop-blur-xl border border-white/15 p-1.5 shadow-[0_18px_42px_rgba(16,27,43,0.38)] ring-1 ring-black/10 ${
          visible ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!visible}
      >
        <div className="grid grid-cols-3 gap-1.5">
          <a
            href={BUSINESS_INFO.phoneHref}
            tabIndex={visible ? 0 : -1}
            className="py-2.5 px-2 rounded-xl bg-white/8 active:scale-[0.97] hover:bg-white/14 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-[#D6A64F] shrink-0" />
            <span>Call</span>
          </a>

          <a
            href={buildWhatsAppUrl({ service: 'Mobile Quick Enquiry' })}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={visible ? 0 : -1}
            className="py-2.5 px-2 rounded-xl bg-[#D6A64F] active:scale-[0.97] hover:bg-[#C4933B] text-[#101B2B] font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={onBookClick}
            tabIndex={visible ? 0 : -1}
            className="py-2.5 px-2 rounded-xl bg-white active:scale-[0.97] hover:bg-slate-100 text-[#101B2B] font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
          >
            <CalendarCheck className="w-3.5 h-3.5 text-[#174B82] shrink-0" />
            <span>Get Quote</span>
          </button>
        </div>
      </motion.nav>
    </div>
  );
}
