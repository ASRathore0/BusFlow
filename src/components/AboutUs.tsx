import { motion } from 'framer-motion';
import { Check, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { SectionHeading } from './SectionHeading';

const ABOUT_HIGHLIGHTS = [
  'Comfortable group transportation',
  'Family and leisure travel',
  'Corporate travel solutions',
  'Wedding transportation',
  'Bus and car rental services',
  'Dedicated customer assistance',
];

export function AboutUs() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(16,27,43,0.12)] border border-slate-200">
              <img
                src="/images/about-fleet.jpg"
                alt="Shree Mahakali Tours And Travels fleet lineup of tourist buses and Tempo Travellers"
                className="w-full aspect-[4/3] object-cover"
                loading="lazy"
              />
            </div>

            {/* Subtle Floating Address Card */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 bg-[#101B2B] text-white p-5 rounded-2xl shadow-xl border border-white/10 max-w-sm">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#D6A64F]/15 border border-[#D6A64F]/40 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-[#D6A64F]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#D6A64F]">
                    Ahmedabad Base
                  </p>
                  <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-relaxed">
                    Ranip, Ahmedabad — Serving local and outstation journeys across Gujarat &amp; India.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pl-4"
          >
            <SectionHeading
              eyebrow="About Us"
              title="Travel With Confidence. Arrive With Comfort."
              align="left"
            />

            <p className="mt-6 text-slate-600 text-base sm:text-lg leading-relaxed">
              Based in Ranip, Ahmedabad, <strong className="font-semibold text-[#101B2B]">Shree Mahakali Tours And Travels</strong> is a trusted travel agency and transportation provider offering well-maintained buses, Tempo Travellers, and private car rentals for groups and individuals.
            </p>
            <p className="mt-4 text-slate-600 text-base leading-relaxed">
              Whether you are coordinating a family pilgrimage, welcoming wedding guests, organizing a corporate team offsite, or planning a leisurely outstation holiday, we focus on clean vehicles, courteous drivers, and attentive coordination from pickup to drop-off.
            </p>

            {/* 6 Core Highlights Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F4F6F8] border border-slate-200/70"
                >
                  <span className="w-6 h-6 rounded-lg bg-[#174B82] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  <span className="text-sm font-semibold text-[#101B2B]">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#fleet"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#101B2B] hover:bg-[#174B82] text-white font-semibold text-sm transition-colors"
              >
                Explore Our Fleet
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-200 hover:border-[#101B2B] text-[#101B2B] font-semibold text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-[#174B82]" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
