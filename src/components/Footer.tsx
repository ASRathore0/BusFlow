import { MapPin, MessageCircle, Navigation, Phone, Star } from 'lucide-react';
import { BUSINESS_INFO, FLEET_VEHICLES, NAV_LINKS } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { Logo } from './Logo';

const FOOTER_SERVICES = [
  'Bus Rental',
  'Luxury Bus Rental',
  'Tempo Traveller Rental',
  'Car Hire',
  'Wedding Transportation',
  'Corporate Travel',
  'Family & Group Tours',
  'Ahmedabad to Dwarka Bus Services',
];

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const year = CURRENT_YEAR;

  return (
    <footer className="bg-[#101B2B] text-slate-300 border-t border-white/10 pb-24 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Introduction */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="light" />
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {BUSINESS_INFO.description}
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-white">
              <Star className="w-4 h-4 fill-[#D6A64F] text-[#D6A64F]" />
              <span>
                {BUSINESS_INFO.googleRating} / 5 Google Rating ({BUSINESS_INFO.googleReviewCount} Reviews)
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D6A64F] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D6A64F] mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_SERVICES.map((service) => (
                <li key={service}>
                  <a href="#services" className="hover:text-white transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Fleet & Contact */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D6A64F] mb-3">
                Our Fleet
              </h3>
              <ul className="space-y-2 text-sm">
                {FLEET_VEHICLES.map((vehicle) => (
                  <li key={vehicle.id}>
                    <a href="#fleet" className="hover:text-white transition-colors">
                      {vehicle.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3 text-sm">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D6A64F]">
                Contact Details
              </h3>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-2.5 text-white font-semibold hover:text-[#D6A64F] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D6A64F] shrink-0" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <div className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#D6A64F] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={buildWhatsAppUrl({ service: 'Footer Travel Enquiry' })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D6A64F] text-[#101B2B] text-xs font-bold hover:bg-[#C4933B] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#D6A64F]" />
                  <span>Directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Ranip, Ahmedabad, Gujarat — Bus Rental, Tempo Traveller &amp; Car Rental</p>
        </div>
      </div>
    </footer>
  );
}
