import test from 'node:test';
import assert from 'node:assert/strict';
import { DENTAL_SERVICES } from '../data/clinic';
import {
  buildAppointmentMessage,
  buildWhatsAppUrl,
  filterServicesByCategory,
  formatReadableDate,
  hasValidationErrors,
  isValidPhoneNumber,
  normalizePhoneNumber,
  validateBookingForm,
  type BookingFormValues,
} from './booking';

test('normalizePhoneNumber strips formatting and keeps leading plus', () => {
  assert.equal(normalizePhoneNumber('079082 26319'), '07908226319');
  assert.equal(normalizePhoneNumber('+91 79082-26319'), '+917908226319');
  assert.equal(normalizePhoneNumber(' (790) 822-6319 '), '7908226319');
});

test('isValidPhoneNumber accepts valid Indian and international numbers and rejects invalid ones', () => {
  assert.equal(isValidPhoneNumber('079082 26319'), true);
  assert.equal(isValidPhoneNumber('7908226319'), true);
  assert.equal(isValidPhoneNumber('+91 79082 26319'), true);
  assert.equal(isValidPhoneNumber('12345'), false);
  assert.equal(isValidPhoneNumber('abc7908226319'), false);
  assert.equal(isValidPhoneNumber(''), false);
});

test('validateBookingForm flags empty required fields and past dates', () => {
  const empty: BookingFormValues = {
    patientName: ' ',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    treatment: '',
    message: '',
  };
  const emptyErrors = validateBookingForm(empty, '2026-12-07');
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.patientName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.preferredDate);
  assert.ok(emptyErrors.preferredTime);
  assert.ok(emptyErrors.treatment);

  const pastDateErrors = validateBookingForm(
    {
      patientName: 'Ananya Sen',
      phone: '079082 26319',
      preferredDate: '2026-12-06',
      preferredTime: 'Morning (9:00 AM – 12:00 PM)',
      treatment: 'Teeth Whitening',
      message: '',
    },
    '2026-12-07',
  );
  assert.equal(pastDateErrors.preferredDate, 'Preferred date cannot be in the past.');
  assert.equal(pastDateErrors.patientName, undefined);
});

test('validateBookingForm passes valid booking payload', () => {
  const validErrors = validateBookingForm(
    {
      patientName: 'Ananya Sen',
      phone: '+91 79082 26319',
      preferredDate: '2026-12-10',
      preferredTime: 'Morning (9:00 AM – 12:00 PM)',
      treatment: 'Dental Consultation',
      message: 'First-time visit',
    },
    '2026-12-07',
  );
  assert.equal(hasValidationErrors(validErrors), false);
});

test('formatReadableDate formats ISO calendar string into readable en-IN date', () => {
  assert.equal(formatReadableDate('2026-12-15'), '15 December 2026');
});

test('buildAppointmentMessage and buildWhatsAppUrl include patient details and proper encoding', () => {
  const message = buildAppointmentMessage({
    patientName: 'Rohit Chatterjee',
    phone: '079082 26319',
    preferredDate: '2026-12-15',
    preferredTime: 'Evening (6:00 PM – 8:30 PM)',
    treatment: 'Root Canal Treatment',
    message: 'Sensitivity in lower molar',
  });

  assert.match(message, /CITY DENTAL CLINIC/);
  assert.match(message, /Rohit Chatterjee/);
  assert.match(message, /15 December 2026/);
  assert.match(message, /Root Canal Treatment/);
  assert.match(message, /Sensitivity in lower molar/);

  const url = buildWhatsAppUrl(message);
  assert.ok(url.startsWith('https://wa.me/917908226319?text='));
  assert.ok(decodeURIComponent(url.split('text=')[1]).includes('Rohit Chatterjee'));
});

test('filterServicesByCategory returns accurate counts across all categories', () => {
  assert.equal(filterServicesByCategory(DENTAL_SERVICES, 'all').length, 10);
  assert.equal(filterServicesByCategory(DENTAL_SERVICES, 'preventive').length, 4);
  assert.equal(filterServicesByCategory(DENTAL_SERVICES, 'restorative').length, 4);
  assert.equal(filterServicesByCategory(DENTAL_SERVICES, 'cosmetic').length, 2);
});
