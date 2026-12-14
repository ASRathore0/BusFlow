import { motion } from 'framer-motion';
import { ArrowRight, Compass, MapPin } from 'lucide-react';
import { DESTINATIONS } from '../data/business';
import { SectionHeading } from './SectionHeading';

interface DestinationsSectionProps {
  onPlanTrip: (destinationName: string) => void;
}

export function DestinationsSection({ onPlanTrip }: DestinationsSectionProps) {
  return (
    <section id="destinations" className="py-16 sm:py-24 bg-[#F4F6F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Popular Destinations"
          title="Suggested Outstation Trips From Ahmedabad"
          subtitle="Explore sought-after pilgrimage, heritage, coastal, and wildlife getaways. All itineraries are arranged as custom private or group charters—not fixed scheduled departures."
          align="center"
        />

        {/* Custom Trip Clarification Strip */}
        <div className="mt-6 max-w-2xl mx-auto flex items-center justify-center gap-2 text-xs sm:text-sm text-[#174B82] bg-white px-4 py-2.5 rounded-full border border-slate-200 shadow-2xs">
          <Compass className="w-4 h-4 text-[#D6A64F] shrink-0" />
          <span className="font-medium text-center">
            Enquire for customized dates, pickup points, and multi-destination circuits.
          </span>
        </div>

        {/* Destinations Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {DESTINATIONS.map((dest, index) => (
            <motion.article
              key={dest.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
              className={`bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-[0_18px_40px_rgba(16,27,43,0.1)] transition-all duration-300 flex flex-col group ${
                index === 0 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                <img
                  src={dest.image}
                  alt={dest.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(16, 27, 43, 0.72) 0%, transparent 55%)',
                  }}
                />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 text-white">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-100">
                    <MapPin className="w-3.5 h-3.5 text-[#D6A64F]" />
                    {dest.region}
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#174B82]">
                  {dest.suggestedTripType}
                </span>
                <h3 className="text-xl font-bold text-[#101B2B] mt-1">{dest.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                  {dest.summary}
                </p>

                <button
                  type="button"
                  onClick={() => onPlanTrip(dest.name)}
                  className="mt-5 w-full py-2.5 px-4 rounded-xl bg-[#F4F6F8] hover:bg-[#101B2B] text-[#101B2B] hover:text-white border border-slate-200 hover:border-[#101B2B] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Plan Your Trip</span>
                  <ArrowRight className="w-4 h-4 text-[#D6A64F]" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
