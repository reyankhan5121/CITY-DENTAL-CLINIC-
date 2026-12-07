import { CLINIC_INFO, type DentalService, type ServiceCategory } from '../data/clinic';

export interface BookingFormValues {
  patientName: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  treatment: string;
  message: string;
}

export interface BookingFormErrors {
  patientName?: string;
  phone?: string;
  preferredDate?: string;
  preferredTime?: string;
  treatment?: string;
}

export const INITIAL_BOOKING_VALUES: BookingFormValues = {
  patientName: '',
  phone: '',
  preferredDate: '',
  preferredTime: '',
  treatment: 'Dental Consultation',
  message: '',
};

/**
 * Strips spaces, hyphens, and parentheses while preserving a leading '+'.
 */
export function normalizePhoneNumber(raw: string): string {
  const trimmed = raw.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  return hasPlus ? `+${digits}` : digits;
}

/**
 * Validates Indian and international phone inputs such as:
 * - 079082 26319 (11 digits starting with 0)
 * - 7908226319 (10 digits)
 * - +91 79082 26319 (12 digits with country code)
 * - international numbers between 10 and 15 digits
 */
export function isValidPhoneNumber(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (/[a-zA-Z]/.test(trimmed)) return false;

  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatReadableDate(isoDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return isoDate;
  }
  const [yearStr, monthStr, dayStr] = isoDate.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  const date = new Date(Date.UTC(year, month - 1, day));

  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function validateBookingForm(
  values: BookingFormValues,
  todayIso: string = getTodayIsoDate(),
): BookingFormErrors {
  const errors: BookingFormErrors = {};

  const trimmedName = values.patientName.trim();
  if (!trimmedName) {
    errors.patientName = 'Please enter the patient’s full name.';
  } else if (trimmedName.length < 2) {
    errors.patientName = 'Name must be at least 2 characters.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter a valid contact phone number.';
  } else if (!isValidPhoneNumber(values.phone)) {
    errors.phone = 'Enter a valid 10 to 15 digit phone number (e.g., 079082 26319).';
  }

  if (!values.preferredDate.trim()) {
    errors.preferredDate = 'Please choose a preferred appointment date.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.preferredDate)) {
    errors.preferredDate = 'Please select a valid calendar date.';
  } else if (values.preferredDate < todayIso) {
    errors.preferredDate = 'Preferred date cannot be in the past.';
  }

  if (!values.preferredTime.trim()) {
    errors.preferredTime = 'Please select a preferred time slot.';
  }

  if (!values.treatment.trim()) {
    errors.treatment = 'Please choose a treatment or consultation type.';
  }

  return errors;
}

export function hasValidationErrors(errors: BookingFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildAppointmentMessage(values: BookingFormValues): string {
  const lines = [
    `Hello ${CLINIC_INFO.name}, I would like to request an appointment.`,
    '',
    `Patient Name: ${values.patientName.trim()}`,
    `Phone Number: ${values.phone.trim()}`,
    `Preferred Date: ${formatReadableDate(values.preferredDate)}`,
    `Preferred Time: ${values.preferredTime.trim()}`,
    `Treatment Enquiry: ${values.treatment.trim()}`,
  ];

  const note = values.message.trim();
  if (note) {
    lines.push(`Additional Note: ${note}`);
  }

  lines.push('');
  lines.push('Please confirm treatment availability and a suitable appointment slot.');

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  message: string,
  whatsappNumber: string = CLINIC_INFO.whatsappNumber,
): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${whatsappNumber}?text=${encoded}`;
}

export function buildGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    `Hello ${CLINIC_INFO.name}, I would like to enquire about dental services and appointment availability.`,
  );
}

export function filterServicesByCategory(
  services: ReadonlyArray<DentalService>,
  category: ServiceCategory,
): ReadonlyArray<DentalService> {
  if (category === 'all') {
    return services;
  }
  return services.filter((service) => service.category === category);
}
