import { motion } from 'framer-motion';
import { ArrowRight, MapPin, ShieldCheck, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface HeroProps {
  onExploreFleet: () => void;
  onGetQuote: () => void;
}

export function Hero({ onExploreFleet, onGetQuote }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-[88vh] sm:min-h-[92vh] flex items-center pt-24 pb-24 sm:pb-32 overflow-hidden bg-[#101B2B]"
    >
      {/* Full-width cinematic coach background */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-coach.jpg"
          alt="Luxury AC tourist coach bus cruising along a highway"
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        {/* Clean editorial dark navy gradient overlay for crisp legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(16, 27, 43, 0.92) 0%, rgba(16, 27, 43, 0.78) 48%, rgba(16, 27, 43, 0.42) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32"
          style={{
            background: 'linear-gradient(to top, rgba(16, 27, 43, 0.85), transparent)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl lg:max-w-3xl">
          {/* Subtle Trust & Location Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 sm:gap-3 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm text-white mb-5 sm:mb-6 max-w-full overflow-hidden"
          >
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#D6A64F] whitespace-nowrap">
              <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#D6A64F] text-[#D6A64F] shrink-0" />
              <span>{BUSINESS_INFO.googleRating} Google Rating</span>
            </span>
            <span className="h-3.5 w-px bg-white/25 shrink-0" aria-hidden="true" />
            <span className="text-slate-100 font-medium whitespace-nowrap">
              {BUSINESS_INFO.googleReviewCount}+{' '}
              <span className="hidden sm:inline">Customer </span>Reviews
            </span>
            <span className="hidden md:inline-block h-3.5 w-px bg-white/25 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline-flex items-center gap-1 text-slate-200 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-[#D6A64F] shrink-0" />
              Ranip, Ahmedabad
            </span>
          </motion.div>

          {/* Main Hero Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08]"
          >
            Your Journey Begins{' '}
            <span className="text-[#D6A64F]">With Comfort.</span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-lg sm:text-xl text-slate-200 leading-relaxed max-w-xl font-normal"
          >
            Reliable Bus &amp; Car Rental Services for Every Journey. Travel Together, Travel Better.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
          >
            <button
              type="button"
              onClick={onExploreFleet}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#D6A64F] hover:bg-[#C4933B] text-[#101B2B] font-bold text-base shadow-lg shadow-[#101B2B]/30 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Explore Our Fleet</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onGetQuote}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-sm font-semibold text-base transition-all duration-200 cursor-pointer"
            >
              <span>Get a Free Quote</span>
            </button>
          </motion.div>

          {/* Clean service scope strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D6A64F]" />
              11 to 56 Seater Buses &amp; Tempo Travellers
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D6A64F]" />
              Private Car Hire &amp; Corporate Travel
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D6A64F]" />
              Weddings, Family Tours &amp; Group Trips
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
