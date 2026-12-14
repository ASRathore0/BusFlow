import { motion } from 'framer-motion';
import { Armchair, Bus, Users, Briefcase, MessageSquareCheck, HeartHandshake } from 'lucide-react';
import { WHY_CHOOSE_POINTS } from '../data/business';
import { SectionHeading } from './SectionHeading';

const POINT_ICONS = [
  Armchair,
  Bus,
  Users,
  Briefcase,
  MessageSquareCheck,
  HeartHandshake,
];

export function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-24 bg-[#101B2B] text-white relative overflow-hidden">
      {/* Subtle architectural background accent */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #D6A64F 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Built Around Comfort, Clarity &amp; Reliability"
          subtitle="Every journey with Shree Mahakali Tours And Travels is supported by practical vehicle choices, attentive coordination, and courteous staff."
          theme="dark"
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_POINTS.map((point, index) => {
            const Icon = POINT_ICONS[index] ?? Bus;
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.25) }}
                className="p-6 sm:p-7 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#D6A64F]/40 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#D6A64F]/15 border border-[#D6A64F]/35 text-[#D6A64F] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-white">{point.title}</h3>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  {point.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
