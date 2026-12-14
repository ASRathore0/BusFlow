import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  RotateCcw,
  User,
  Users,
  Bus,
  AlertCircle,
} from 'lucide-react';
import { FLEET_VEHICLES } from '../data/business';
import { buildWhatsAppUrl, formatWhatsAppMessage } from '../utils/whatsapp';

export interface EnquiryDraft {
  vehicle?: string;
  destination?: string;
  service?: string;
  journeyType?: JourneyType;
  timestamp: number;
}

export type JourneyType = 'One Way' | 'Round Trip' | 'Local' | 'Outstation';

interface QuickBookingProps {
  draft?: EnquiryDraft | null;
}

interface FormState {
  journeyType: JourneyType;
  pickup: string;
  destination: string;
  journeyDate: string;
  returnDate: string;
  passengers: string;
  vehicle: string;
  service: string;
  name: string;
  mobile: string;
}

interface FormErrors {
  pickup?: string;
  destination?: string;
  journeyDate?: string;
  returnDate?: string;
  passengers?: string;
  name?: string;
  mobile?: string;
}

const JOURNEY_TYPES: JourneyType[] = ['One Way', 'Round Trip', 'Local', 'Outstation'];

const VEHICLE_OPTIONS = [
  'Not Sure — Please Recommend',
  ...FLEET_VEHICLES.map((v) => v.name),
  'Private Car Hire (Sedan / SUV)',
];

const getTodayString = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const TODAY_DATE = getTodayString();

export function QuickBooking({ draft }: QuickBookingProps) {
  const today = TODAY_DATE;

  const [form, setForm] = useState<FormState>({
    journeyType: 'Outstation',
    pickup: 'Ahmedabad',
    destination: '',
    journeyDate: '',
    returnDate: '',
    passengers: '',
    vehicle: 'Not Sure — Please Recommend',
    service: '',
    name: '',
    mobile: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [draftBanner, setDraftBanner] = useState<string>('');
  const [lastDraftTs, setLastDraftTs] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync incoming pre-fill selections from Fleet, Services, or Destinations during render
  if (draft && draft.timestamp !== lastDraftTs) {
    setLastDraftTs(draft.timestamp);
    setStatus('idle');
    setForm((prev) => ({
      ...prev,
      vehicle: draft.vehicle ?? prev.vehicle,
      destination: draft.destination ?? prev.destination,
      service: draft.service ?? prev.service,
      journeyType: draft.journeyType ?? prev.journeyType,
    }));

    const parts: string[] = [];
    if (draft.vehicle) parts.push(`Vehicle: ${draft.vehicle}`);
    if (draft.service) parts.push(`Service: ${draft.service}`);
    if (draft.destination) parts.push(`Destination: ${draft.destination}`);
    setDraftBanner(parts.length > 0 ? `Pre-filled for ${parts.join(' · ')}` : '');
  }

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.pickup.trim()) next.pickup = 'Please enter a pickup location.';
    if (!form.destination.trim()) next.destination = 'Please enter your destination.';
    if (!form.journeyDate) {
      next.journeyDate = 'Please select your journey date.';
    } else if (form.journeyDate < today) {
      next.journeyDate = 'Journey date cannot be in the past.';
    }

    if (form.returnDate && form.journeyDate && form.returnDate < form.journeyDate) {
      next.returnDate = 'Return date must be on or after the journey date.';
    }

    const pax = Number(form.passengers);
    if (!form.passengers.trim() || Number.isNaN(pax) || pax < 1 || pax > 500) {
      next.passengers = 'Enter a valid number of passengers.';
    }

    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }

    const digits = form.mobile.replace(/\D/g, '');
    const normalized = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(normalized)) {
      next.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }

    return next;
  };

  const whatsappPayload = {
    service: form.service || 'Bus / Car Rental Quote',
    vehicle: form.vehicle,
    journeyType: form.journeyType,
    pickup: form.pickup.trim(),
    destination: form.destination.trim(),
    journeyDate: form.journeyDate,
    returnDate: form.returnDate || undefined,
    passengers: form.passengers.trim(),
    name: form.name.trim(),
    mobile: form.mobile.trim(),
  };

  const whatsappUrl = buildWhatsAppUrl(whatsappPayload);
  const formattedPreview = formatWhatsAppMessage(whatsappPayload);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }, 350);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedPreview);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="quick-booking" className="relative z-20 -mt-12 sm:-mt-16 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white rounded-2xl sm:rounded-3xl shadow-[0_20px_60px_rgba(16,27,43,0.12)] border border-slate-200/90 overflow-hidden"
        >
          {/* Panel Header */}
          <div className="bg-[#101B2B] px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6A64F]">
                Quick Booking Enquiry
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-0.5">
                Request a Custom Travel Quote
              </h2>
            </div>

            {draftBanner ? (
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#D6A64F]/15 border border-[#D6A64F]/40 text-[#D6A64F] text-xs sm:text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{draftBanner}</span>
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-slate-300 max-w-sm">
                Share your trip details to generate an instant WhatsApp quotation enquiry with our Ahmedabad desk.
              </p>
            )}
          </div>

          {status === 'success' ? (
            <div className="p-6 sm:p-10 bg-white">
              <div className="max-w-2xl mx-auto text-center">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-[#101B2B]">
                  WhatsApp Enquiry Ready
                </h3>
                <p className="mt-2 text-slate-600 text-sm sm:text-base">
                  If WhatsApp did not open automatically, click the button below to send your enquiry to{' '}
                  <span className="font-semibold text-[#101B2B]">+91 98256 92935</span>. Our team will review your requirements and share vehicle availability and quotation details directly.
                </p>

                <div className="mt-6 text-left bg-[#F4F6F8] border border-slate-200 rounded-2xl p-4 sm:p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Formatted Enquiry Message
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174B82] hover:text-[#101B2B] cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copied ? 'Copied!' : 'Copy text'}</span>
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap text-xs sm:text-sm text-[#101B2B] font-sans leading-relaxed">
                    {formattedPreview}
                  </pre>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D6A64F] hover:bg-[#C4933B] text-[#101B2B] font-bold text-sm shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Open WhatsApp Enquiry</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-sm transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Edit Enquiry Details</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-6">
              {/* Journey Type Selector */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                  Journey Type
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {JOURNEY_TYPES.map((type) => {
                    const active = form.journeyType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => updateField('journeyType', type)}
                        className={`py-2.5 px-4 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#101B2B] text-white border-[#101B2B] shadow-sm'
                            : 'bg-[#F4F6F8] text-slate-700 border-slate-200 hover:border-[#174B82]/50 hover:bg-white'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Grid Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {/* Pickup Location */}
                <div>
                  <label htmlFor="qb-pickup" className="block text-xs font-semibold text-[#101B2B] mb-1.5">
                    Pickup Location <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="qb-pickup"
                      type="text"
                      value={form.pickup}
                      onChange={(e) => updateField('pickup', e.target.value)}
                      placeholder="e.g., Ranip, Ahmedabad"
                      className={`w-full pl-10 pr-3.5 py-3 rounded-xl border text-sm bg-[#F4F6F8] focus:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#174B82]/25 ${
                        errors.pickup ? 'border-red-400 bg-red-50/40' : 'border-slate-200 focus:border-[#174B82]'
                      }`}
                    />
                  </div>
                  {errors.pickup && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.pickup}
                    </p>
                  )}
                </div>

                {/* Destination */}
                <div>
                  <label htmlFor="qb-destination" className="block text-xs font-semibold text-[#101B2B] mb-1.5">
                    Destination <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <Navigation className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="qb-destination"
                      type="text"
                      value={form.destination}
                      onChange={(e) => updateField('destination', e.target.value)}
                      placeholder="e.g., Dwarka, Udaipur"
                      className={`w-full pl-10 pr-3.5 py-3 rounded-xl border text-sm bg-[#F4F6F8] focus:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#174B82]/25 ${
                        errors.destination ? 'border-red-400 bg-red-50/40' : 'border-slate-200 focus:border-[#174B82]'
                      }`}
                    />
                  </div>
                  {errors.destination && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.destination}
                    </p>
                  )}
                </div>

                {/* Journey Date */}
                <div>
                  <label htmlFor="qb-date" className="block text-xs font-semibold text-[#101B2B] mb-1.5">
                    Journey Date <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="qb-date"
                      type="date"
                      min={today}
                      value={form.journeyDate}
                      onChange={(e) => updateField('journeyDate', e.target.value)}
                      className={`w-full pl-10 pr-3.5 py-3 rounded-xl border text-sm bg-[#F4F6F8] focus:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#174B82]/25 ${
                        errors.journeyDate ? 'border-red-400 bg-red-50/40' : 'border-slate-200 focus:border-[#174B82]'
                      }`}
                    />
                  </div>
                  {errors.journeyDate && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.journeyDate}
                    </p>
                  )}
                </div>

                {/* Return Date */}
                <div>
                  <label htmlFor="qb-return-date" className="block text-xs font-semibold text-[#101B2B] mb-1.5">
                    Return Date <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="qb-return-date"
                      type="date"
                      min={form.journeyDate || today}
                      value={form.returnDate}
                      onChange={(e) => updateField('returnDate', e.target.value)}
                      className={`w-full pl-10 pr-3.5 py-3 rounded-xl border text-sm bg-[#F4F6F8] focus:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#174B82]/25 ${
                        errors.returnDate ? 'border-red-400 bg-red-50/40' : 'border-slate-200 focus:border-[#174B82]'
                      }`}
                    />
                  </div>
                  {errors.returnDate && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.returnDate}
                    </p>
                  )}
                </div>

                {/* Number of Passengers */}
                <div>
                  <label htmlFor="qb-passengers" className="block text-xs font-semibold text-[#101B2B] mb-1.5">
                    Number of Passengers <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="qb-passengers"
                      type="number"
                      min={1}
                      max={500}
                      value={form.passengers}
                      onChange={(e) => updateField('passengers', e.target.value)}
                      placeholder="e.g., 25"
                      className={`w-full pl-10 pr-3.5 py-3 rounded-xl border text-sm bg-[#F4F6F8] focus:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#174B82]/25 ${
                        errors.passengers ? 'border-red-400 bg-red-50/40' : 'border-slate-200 focus:border-[#174B82]'
                      }`}
                    />
                  </div>
                  {errors.passengers && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.passengers}
                    </p>
                  )}
                </div>

                {/* Vehicle Preference */}
                <div>
                  <label htmlFor="qb-vehicle" className="block text-xs font-semibold text-[#101B2B] mb-1.5">
                    Vehicle Preference
                  </label>
                  <div className="relative">
                    <Bus className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="qb-vehicle"
                      value={form.vehicle}
                      onChange={(e) => updateField('vehicle', e.target.value)}
                      className="w-full pl-10 pr-8 py-3 rounded-xl border border-slate-200 text-sm bg-[#F4F6F8] focus:bg-white focus:border-[#174B82] focus:outline-none focus:ring-2 focus:ring-[#174B82]/25 transition-colors"
                    >
                      {VEHICLE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label htmlFor="qb-name" className="block text-xs font-semibold text-[#101B2B] mb-1.5">
                    Your Name <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="qb-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="Full name"
                      className={`w-full pl-10 pr-3.5 py-3 rounded-xl border text-sm bg-[#F4F6F8] focus:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#174B82]/25 ${
                        errors.name ? 'border-red-400 bg-red-50/40' : 'border-slate-200 focus:border-[#174B82]'
                      }`}
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label htmlFor="qb-mobile" className="block text-xs font-semibold text-[#101B2B] mb-1.5">
                    Mobile Number <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="qb-mobile"
                      type="tel"
                      inputMode="tel"
                      value={form.mobile}
                      onChange={(e) => updateField('mobile', e.target.value)}
                      placeholder="10-digit mobile number"
                      className={`w-full pl-10 pr-3.5 py-3 rounded-xl border text-sm bg-[#F4F6F8] focus:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#174B82]/25 ${
                        errors.mobile ? 'border-red-400 bg-red-50/40' : 'border-slate-200 focus:border-[#174B82]'
                      }`}
                    />
                  </div>
                  {errors.mobile && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.mobile}
                    </p>
                  )}
                </div>
              </div>

              {/* Submit Row */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100">
                <p className="text-xs text-slate-500">
                  No instant online payment required. Enquiry opens a formatted WhatsApp quote request to{' '}
                  <span className="font-semibold text-[#101B2B]">+91 98256 92935</span>.
                </p>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-[#D6A64F] hover:bg-[#C4933B] disabled:opacity-70 text-[#101B2B] font-bold text-sm sm:text-base shadow-md shadow-[#D6A64F]/20 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shrink-0"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Preparing Quote...</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle className="w-4 h-4" />
                      <span>Request a Quote</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
