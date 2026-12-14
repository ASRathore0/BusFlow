import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Users, Sparkles, Info } from 'lucide-react';
import { FLEET_VEHICLES, type FleetVehicle } from '../data/business';
import { SectionHeading } from './SectionHeading';

interface FleetSectionProps {
  onEnquireVehicle: (vehicleName: string) => void;
}

type CategoryFilter = 'all' | 'tempo' | 'mini-bus' | 'coach';

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Vehicles' },
  { id: 'tempo', label: 'Tempo Travellers' },
  { id: 'mini-bus', label: '29 & 37 Seater Buses' },
  { id: 'coach', label: '49 & 56 Seater Coaches' },
];

export function FleetSection({ onEnquireVehicle }: FleetSectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [showAllExpanded, setShowAllExpanded] = useState(true);

  const filteredVehicles =
    filter === 'all'
      ? FLEET_VEHICLES
      : FLEET_VEHICLES.filter((v) => v.category === filter);

  const visibleVehicles = showAllExpanded ? filteredVehicles : filteredVehicles.slice(0, 3);

  return (
    <section id="fleet" className="py-16 sm:py-24 bg-[#F4F6F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Fleet"
          title="Vehicles Tailored for Every Group Size"
          subtitle="Choose from compact Tempo Travellers, executive mini buses, and full-size AC luxury coaches. Select a category below to request a custom quote."
          align="left"
          action={
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setShowAllExpanded(true);
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-200 hover:border-[#101B2B] text-[#101B2B] text-sm font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <span>View All Vehicles ({FLEET_VEHICLES.length})</span>
              <ArrowRight className="w-4 h-4 text-[#174B82]" />
            </button>
          }
        />

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          {FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setFilter(item.id);
                  setShowAllExpanded(true);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#101B2B] text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:text-[#101B2B] hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Fleet Grid (Horizontal snap-scroll on mobile when showing all, crisp grid on md+) */}
        <div className="mt-8 flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0 no-scrollbar">
          {visibleVehicles.map((vehicle, index) => (
            <FleetCard
              key={vehicle.id}
              vehicle={vehicle}
              index={index}
              onEnquire={() => onEnquireVehicle(vehicle.name)}
            />
          ))}
        </div>

        {/* Transparent note on representative vehicle photography & car rental option */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-white border border-slate-200/80 text-xs sm:text-sm text-slate-600">
          <div className="flex items-start sm:items-center gap-2.5">
            <Info className="w-4 h-4 text-[#174B82] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              Vehicle images shown represent each seating category. Also need private sedans or SUVs?{' '}
              <button
                type="button"
                onClick={() => onEnquireVehicle('Private Car Hire (Sedan / SUV)')}
                className="font-semibold text-[#174B82] underline underline-offset-4 hover:text-[#101B2B] cursor-pointer"
              >
                Enquire for Car Hire
              </button>
              .
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

interface FleetCardProps {
  vehicle: FleetVehicle;
  index: number;
  onEnquire: () => void;
}

function FleetCard({ vehicle, index, onEnquire }: FleetCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      className="min-w-[84vw] sm:min-w-[340px] md:min-w-0 snap-start bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-[0_18px_40px_rgba(16,27,43,0.1)] transition-all duration-300 flex flex-col group"
    >
      {/* Vehicle Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={vehicle.image}
          alt={vehicle.imageAlt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 p-3.5 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#101B2B]/90 backdrop-blur-sm text-white text-xs font-semibold">
            <Users className="w-3.5 h-3.5 text-[#D6A64F]" />
            {vehicle.capacityLabel}
          </span>

          {vehicle.featured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D6A64F] text-[#101B2B] text-[11px] font-bold">
              <Sparkles className="w-3 h-3" />
              Popular Choice
            </span>
          )}
        </div>
      </div>

      {/* Vehicle Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#174B82]">
          {vehicle.categoryLabel}
        </span>
        <h3 className="text-xl font-bold text-[#101B2B] mt-1">{vehicle.name}</h3>

        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
          {vehicle.description}
        </p>

        {/* Suitable-for tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {vehicle.suitableFor.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg bg-[#F4F6F8] text-slate-700 text-xs font-medium border border-slate-200/70"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={onEnquire}
          className="mt-5 w-full py-3 px-4 rounded-xl bg-[#101B2B] hover:bg-[#174B82] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <span>Enquire Now</span>
          <ArrowRight className="w-4 h-4 text-[#D6A64F]" />
        </button>
      </div>
    </motion.article>
  );
}
