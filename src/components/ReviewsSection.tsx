import { motion } from 'framer-motion';
import { ExternalLink, Quote, Star } from 'lucide-react';
import { BUSINESS_INFO, GOOGLE_REVIEWS } from '../data/business';
import { SectionHeading } from './SectionHeading';

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Customer Reviews"
            title="Trusted by Travellers Across Ahmedabad"
            subtitle="Read feedback from travellers who chose Shree Mahakali Tours And Travels for their family trips, group tours, and transportation needs."
            align="left"
          />

          {/* Google Rating Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="w-full lg:w-auto shrink-0 bg-[#101B2B] text-white rounded-2xl p-5 sm:p-6 shadow-lg border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6"
          >
            <div className="flex items-center justify-between sm:block gap-4">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    {BUSINESS_INFO.googleRating}
                  </span>
                  <span className="text-sm font-medium text-slate-300">/ 5</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-slate-300">
                  {BUSINESS_INFO.googleReviewCount} Google Reviews
                </p>
              </div>

              <div className="sm:mt-2 flex flex-col items-end sm:items-start gap-1">
                <div className="flex items-center gap-1" aria-label="4.5 out of 5 stars">
                  {[0, 1, 2, 3].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D6A64F] text-[#D6A64F]" />
                  ))}
                  {/* Half star visual */}
                  <span className="relative inline-flex w-4 h-4">
                    <Star className="w-4 h-4 text-slate-500" />
                    <span className="absolute inset-0 overflow-hidden w-1/2">
                      <Star className="w-4 h-4 fill-[#D6A64F] text-[#D6A64F]" />
                    </span>
                  </span>
                </div>
                <span className="text-[11px] font-medium text-[#D6A64F] sm:hidden">
                  Google Rating
                </span>
              </div>
            </div>

            <a
              href={BUSINESS_INFO.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D6A64F] hover:bg-[#C4933B] text-[#101B2B] font-bold text-sm transition-colors"
            >
              <span>View Google Reviews</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* 3 Verified Review Excerpts */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {GOOGLE_REVIEWS.map((review, index) => (
            <motion.blockquote
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="p-5 sm:p-7 rounded-2xl bg-[#F4F6F8] border border-slate-200/90 flex flex-col justify-between shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#D6A64F] text-[#D6A64F]" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#174B82]/25" aria-hidden="true" />
                </div>

                <p className="text-base sm:text-lg font-medium text-[#101B2B] leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs">
                <span className="font-semibold text-[#174B82]">Verified {review.source}</span>
                <span className="text-slate-500">Ahmedabad</span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
