import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Bus,
  BusFront,
  Car,
  Compass,
  Crown,
  Gem,
  Heart,
  Home,
  MapPin,
  PackageCheck,
  Sparkles,
  Sun,
  Truck,
  Users,
} from 'lucide-react';
import { SERVICES_LIST, type ServiceItem } from '../data/business';
import { SectionHeading } from './SectionHeading';

interface ServicesSectionProps {
  onEnquireService: (serviceName: string) => void;
}

type ServiceFilter = 'all' | 'rentals' | 'tours' | 'occasions';

const SERVICE_FILTERS: { id: ServiceFilter; label: string }[] = [
  { id: 'all', label: 'All Services (15)' },
  { id: 'rentals', label: 'Bus & Car Rentals' },
  { id: 'tours', label: 'Tours & Day Trips' },
  { id: 'occasions', label: 'Weddings, Corporate & Couples' },
];

const ICON_MAP: Record<ServiceItem['iconName'], typeof Bus> = {
  Heart,
  Car,
  Briefcase,
  Users,
  Sun,
  Home,
  Compass,
  PackageCheck,
  Sparkles,
  Bus,
  Crown,
  BusFront,
  Truck,
  Gem,
  MapPin,
};

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  const [filter, setFilter] = useState<ServiceFilter>('all');

  const items =
    filter === 'all'
      ? SERVICES_LIST
      : SERVICES_LIST.filter((service) => service.category === filter);

  return (
    <section id="services" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Complete Travel &amp; Transportation Solutions"
          subtitle="From private car hire and couples getaways to wedding buses, corporate travel, and Ahmedabad to Dwarka pilgrimage tours."
          align="center"
        />

        {/* Service Category Filter */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {SERVICE_FILTERS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#101B2B] text-white shadow-sm'
                    : 'bg-[#F4F6F8] text-slate-600 hover:text-[#101B2B] border border-slate-200/70'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.24) }}
                className="group p-6 rounded-2xl bg-[#F4F6F8] hover:bg-white border border-slate-200/80 hover:border-[#174B82]/30 hover:shadow-[0_14px_34px_rgba(16,27,43,0.08)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#101B2B] group-hover:bg-[#174B82] text-[#D6A64F] flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#101B2B]">{service.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/70 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onEnquireService(service.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174B82] group-hover:text-[#101B2B] transition-colors cursor-pointer"
                  >
                    <span>Enquire About This Service</span>
                    <ArrowUpRight className="w-4 h-4 text-[#D6A64F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
