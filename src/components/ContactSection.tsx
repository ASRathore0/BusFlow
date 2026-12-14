import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { SectionHeading } from './SectionHeading';

interface ContactErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Bus / Coach Rental');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    const digits = phone.replace(/\D/g, '');
    const normalized = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(normalized)) {
      next.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!message.trim() || message.trim().length < 6) {
      next.message = 'Please share a brief note about your travel enquiry.';
    }
    return next;
  };

  const whatsappContactUrl = buildWhatsAppUrl({
    service: subject,
    name: name.trim() || undefined,
    mobile: phone.trim() || undefined,
    notes: message.trim() || undefined,
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('submitting');
    setTimeout(() => {
      setStatus('sent');
      window.open(whatsappContactUrl, '_blank', 'noopener,noreferrer');
    }, 350);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact & Location"
          title="Let's Plan Your Next Journey."
          subtitle="Reach our Ranip, Ahmedabad office by phone, WhatsApp, or visit us in person to discuss vehicle options and customized trip itineraries."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Business Details + Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 flex flex-col justify-between bg-[#F4F6F8] rounded-2xl sm:rounded-3xl border border-slate-200/90 p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#174B82]">
                  Office &amp; Dispatch Desk
                </span>
                <h3 className="text-2xl font-bold text-[#101B2B] mt-1">
                  {BUSINESS_INFO.name}
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#101B2B] text-[#D6A64F] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="text-lg font-bold text-[#101B2B] hover:text-[#174B82] transition-colors"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#101B2B] text-[#D6A64F] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Ahmedabad Address
                    </p>
                    <p className="text-sm sm:text-base text-[#101B2B] leading-relaxed mt-0.5">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* Prominent Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="py-3 px-4 rounded-xl bg-[#101B2B] hover:bg-[#174B82] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D6A64F]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsAppUrl({ service: 'Direct Contact Enquiry' })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl bg-[#D6A64F] hover:bg-[#C4933B] text-[#101B2B] font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={BUSINESS_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-[#101B2B] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Navigation className="w-4 h-4 text-[#174B82]" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Maps */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-200 h-64 sm:h-72">
              <iframe
                title="Shree Mahakali Tours And Travels Location Map"
                src={BUSINESS_INFO.mapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Right Column: Contact Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6 bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-[0_16px_45px_rgba(16,27,43,0.06)] p-6 sm:p-8 flex flex-col justify-center"
          >
            {status === 'sent' ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-[#101B2B]">Message Prepared</h3>
                <p className="text-slate-600 text-sm sm:text-base max-w-md mx-auto">
                  Thank you, <span className="font-semibold text-[#101B2B]">{name}</span>. Your message has been formatted for WhatsApp so our team can respond promptly.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={whatsappContactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D6A64F] hover:bg-[#C4933B] text-[#101B2B] font-bold text-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setName('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="w-full sm:w-auto px-5 py-3.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-sm cursor-pointer"
                  >
                    New Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#174B82]">
                    Send an Enquiry
                  </span>
                  <h3 className="text-2xl font-bold text-[#101B2B] mt-1">
                    Direct Contact Form
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Have questions about group seating, custom routes, or wedding transportation? Write to us below.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cf-name" className="block text-xs font-semibold text-[#101B2B] mb-1.5">
                      Your Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cf-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Full name"
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F4F6F8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#174B82]/25 ${
                        errors.name ? 'border-red-400' : 'border-slate-200 focus:border-[#174B82]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cf-phone" className="block text-xs font-semibold text-[#101B2B] mb-1.5">
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cf-phone"
                      type="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="10-digit mobile number"
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F4F6F8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#174B82]/25 ${
                        errors.phone ? 'border-red-400' : 'border-slate-200 focus:border-[#174B82]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="cf-subject" className="block text-xs font-semibold text-[#101B2B] mb-1.5">
                    Service Requirement
                  </label>
                  <select
                    id="cf-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-[#F4F6F8] focus:bg-white focus:border-[#174B82] focus:outline-none focus:ring-2 focus:ring-[#174B82]/25"
                  >
                    <option value="Bus / Coach Rental">Bus / Coach Rental</option>
                    <option value="Tempo Traveller Rental">Tempo Traveller Rental</option>
                    <option value="Car Hire">Car Hire</option>
                    <option value="Wedding Transportation">Wedding Transportation</option>
                    <option value="Corporate Travel">Corporate Travel</option>
                    <option value="Family / Group Tour Package">Family / Group Tour Package</option>
                    <option value="Ahmedabad to Dwarka Bus Service">Ahmedabad to Dwarka Bus Service</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="cf-message" className="block text-xs font-semibold text-[#101B2B] mb-1.5">
                    Trip Details / Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="cf-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share your travel dates, approximate passenger count, pickup area in Ahmedabad, and destination..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F4F6F8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#174B82]/25 resize-y ${
                      errors.message ? 'border-red-400' : 'border-slate-200 focus:border-[#174B82]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#101B2B] hover:bg-[#174B82] disabled:opacity-70 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#D6A64F]" />
                      <span>Send Enquiry via WhatsApp</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
