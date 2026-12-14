export const BUSINESS_WHATSAPP_NUMBER = '919825692935';
export const BUSINESS_PHONE_DISPLAY = '+91 98256 92935';
export const BUSINESS_PHONE_HREF = 'tel:+919825692935';

export interface WhatsAppEnquiryPayload {
  service?: string;
  vehicle?: string;
  journeyType?: string;
  pickup?: string;
  destination?: string;
  journeyDate?: string;
  returnDate?: string;
  passengers?: string;
  name?: string;
  mobile?: string;
  notes?: string;
}

/**
 * Formats a clean, structured WhatsApp enquiry message for Shree Mahakali Tours And Travels.
 */
export function formatWhatsAppMessage(payload: WhatsAppEnquiryPayload): string {
  const lines: string[] = [
    'Hello Shree Mahakali Tours And Travels,',
    'I would like to request a travel / rental quote with the following details:',
    '',
  ];

  if (payload.service) lines.push(`• Service: ${payload.service}`);
  if (payload.vehicle) lines.push(`• Vehicle Preference: ${payload.vehicle}`);
  if (payload.journeyType) lines.push(`• Journey Type: ${payload.journeyType}`);
  if (payload.pickup) lines.push(`• Pickup Location: ${payload.pickup}`);
  if (payload.destination) lines.push(`• Destination: ${payload.destination}`);
  if (payload.journeyDate) lines.push(`• Journey Date: ${payload.journeyDate}`);
  if (payload.returnDate) lines.push(`• Return Date: ${payload.returnDate}`);
  if (payload.passengers) lines.push(`• Number of Passengers: ${payload.passengers}`);
  if (payload.name) lines.push(`• Name: ${payload.name}`);
  if (payload.mobile) lines.push(`• Mobile Number: ${payload.mobile}`);
  if (payload.notes) lines.push(`• Additional Notes: ${payload.notes}`);

  lines.push('', 'Please share vehicle options and quotation details. Thank you.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(payload: WhatsAppEnquiryPayload): string {
  const text = encodeURIComponent(formatWhatsAppMessage(payload));
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${text}`;
}
