import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X, MessageCircle, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { Logo } from './Logo';

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(16,27,43,0.08)] border-b border-slate-200/80 py-2.5'
            : 'bg-[#101B2B]/80 backdrop-blur-md border-b border-white/10 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Logo variant={scrolled ? 'dark' : 'light'} compact />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  scrolled
                    ? 'text-slate-700 hover:text-[#101B2B] hover:bg-slate-100'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA & Contact */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={BUSINESS_INFO.phoneHref}
              className={`hidden xl:inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-2 rounded-lg transition-colors ${
                scrolled
                  ? 'text-[#174B82] hover:bg-slate-100'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
              aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}
            >
              <Phone className="w-4 h-4 text-[#D6A64F]" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D6A64F] hover:bg-[#C4933B] text-[#101B2B] text-sm font-bold shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Book Your Journey</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Hamburger Trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={BUSINESS_INFO.phoneHref}
              className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border transition-colors ${
                scrolled
                  ? 'border-slate-200 text-[#101B2B] hover:bg-slate-100'
                  : 'border-white/20 text-white hover:bg-white/10'
              }`}
              aria-label="Call Now"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border transition-colors cursor-pointer ${
                scrolled
                  ? 'border-slate-200 text-[#101B2B] hover:bg-slate-100'
                  : 'border-white/20 text-white hover:bg-white/10'
              }`}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#101B2B]/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto h-full w-full max-w-sm bg-white flex flex-col justify-between shadow-2xl"
              aria-label="Mobile Navigation"
            >
              <div>
                <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                  <Logo variant="dark" compact />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                    aria-label="Close navigation menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="px-4 py-5 space-y-1">
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className="flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-semibold text-[#101B2B] hover:bg-[#F4F6F8] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                    </a>
                  ))}
                </nav>
              </div>

              <div className="p-5 border-t border-slate-100 bg-[#F4F6F8] space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookClick();
                  }}
                  className="w-full py-3.5 px-5 rounded-xl bg-[#101B2B] text-white font-bold text-base flex items-center justify-center gap-2 shadow-sm hover:bg-[#174B82] transition-colors cursor-pointer"
                >
                  <span>Book Your Journey</span>
                  <ArrowRight className="w-4 h-4 text-[#D6A64F]" />
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="py-3 px-4 rounded-xl bg-white border border-slate-200 text-[#101B2B] font-semibold text-sm flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#174B82]" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl({ service: 'General Travel Enquiry' })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-xl bg-[#D6A64F] text-[#101B2B] font-semibold text-sm flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
