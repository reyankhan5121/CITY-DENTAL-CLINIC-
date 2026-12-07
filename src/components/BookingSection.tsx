import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CalendarClock,
  Check,
  Copy,
  Edit3,
  ExternalLink,
  Phone,
  Send,
} from 'lucide-react';
import { CLINIC_INFO, DENTAL_SERVICES, PREFERRED_TIME_SLOTS } from '../data/clinic';
import {
  INITIAL_BOOKING_VALUES,
  buildAppointmentMessage,
  buildGeneralWhatsAppUrl,
  buildWhatsAppUrl,
  formatReadableDate,
  getTodayIsoDate,
  hasValidationErrors,
  validateBookingForm,
  type BookingFormErrors,
  type BookingFormValues,
} from '../utils/booking';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingSectionProps {
  selectedTreatment: string;
}

interface PreparedRequest {
  values: BookingFormValues;
  message: string;
  whatsappUrl: string;
}

export function BookingSection({ selectedTreatment }: BookingSectionProps) {
  const [values, setValues] = useState<BookingFormValues>({
    ...INITIAL_BOOKING_VALUES,
    treatment: selectedTreatment || INITIAL_BOOKING_VALUES.treatment,
  });
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [preparedRequest, setPreparedRequest] = useState<PreparedRequest | null>(null);
  const [copied, setCopied] = useState(false);

  const todayIso = getTodayIsoDate();

  useEffect(() => {
    if (!selectedTreatment) return;
    setValues((prev) => ({ ...prev, treatment: selectedTreatment }));
    setErrors((prev) => ({ ...prev, treatment: undefined }));
    setPreparedRequest(null);
  }, [selectedTreatment]);

  const handleChange = <K extends keyof BookingFormValues>(
    field: K,
    nextValue: BookingFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateBookingForm(values, todayIso);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      const firstInvalidField = Object.keys(validationErrors)[0];
      const fieldEl = document.getElementById(`booking-${firstInvalidField}`);
      fieldEl?.focus();
      return;
    }

    const message = buildAppointmentMessage(values);
    const whatsappUrl = buildWhatsAppUrl(message);
    setErrors({});
    setCopied(false);
    setPreparedRequest({
      values: { ...values },
      message,
      whatsappUrl,
    });
  };

  const handleCopyMessage = async () => {
    if (!preparedRequest) return;
    try {
      await navigator.clipboard.writeText(preparedRequest.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setPreparedRequest(null);
    setValues({
      ...INITIAL_BOOKING_VALUES,
      treatment: selectedTreatment || INITIAL_BOOKING_VALUES.treatment,
    });
    setErrors({});
    setCopied(false);
  };

  const inputBaseClass =
    'mt-2 block w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-[14.5px] text-[#102C46] placeholder:text-[#5A6D80]/65 transition-colors duration-150 focus:border-[#102C46] focus:outline-none focus:ring-2 focus:ring-[#C6A66B]/35';

  return (
    <section
      id="book-appointment"
      aria-labelledby="booking-heading"
      className="bg-[#F5F7FA] py-16 sm:py-20 lg:py-24 border-t border-[#102C46]/6"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left column: clear booking guidance & direct phone/WhatsApp options */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium tracking-[0.04em] text-[#7B602F]">
              Appointment Request
            </p>
            <h2
              id="booking-heading"
              className="mt-3 font-serif text-[clamp(2rem,3.2vw,2.9rem)] font-medium leading-[1.14] tracking-[-0.015em] text-[#102C46]"
            >
              Request Your Visit With Ease.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.74] text-[#3A4D60]">
              Share your preferred date, time window, and treatment enquiry below. Submitting the
              form prepares a direct WhatsApp message to {CLINIC_INFO.name} so the clinic staff can
              confirm your appointment personally.
            </p>

            <ol className="mt-9 space-y-5 border-t border-[#102C46]/10 pt-8">
              <li className="flex items-start gap-4">
                <span className="font-serif text-[16px] font-semibold tabular-nums text-[#7B602F] mt-0.5">
                  01.
                </span>
                <div>
                  <h3 className="font-sans text-[14.5px] font-semibold text-[#102C46]">
                    Enter Your Preferences
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-[1.6] text-[#5A6D80]">
                    Add your contact details, preferred date, time window, and treatment enquiry.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="font-serif text-[16px] font-semibold tabular-nums text-[#7B602F] mt-0.5">
                  02.
                </span>
                <div>
                  <h3 className="font-sans text-[14.5px] font-semibold text-[#102C46]">
                    Send Directly via WhatsApp
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-[1.6] text-[#5A6D80]">
                    Review the formatted message and open WhatsApp to send it directly to the front
                    desk.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="font-serif text-[16px] font-semibold tabular-nums text-[#7B602F] mt-0.5">
                  03.
                </span>
                <div>
                  <h3 className="font-sans text-[14.5px] font-semibold text-[#102C46]">
                    Receive Clinic Confirmation
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-[1.6] text-[#5A6D80]">
                    Appointments are confirmed only after the clinic team replies via WhatsApp or
                    phone.
                  </p>
                </div>
              </li>
            </ol>

            <div className="mt-10 border-t border-[#102C46]/10 pt-7">
              <p className="text-[12.5px] font-medium text-[#5A6D80]">
                Prefer to speak directly with the clinic?
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#102C46]/18 bg-white px-4 py-2.5 text-[13.5px] font-semibold tabular-nums text-[#102C46] whitespace-nowrap transition-colors hover:border-[#102C46]/40 hover:bg-[#EAF5FA]/50"
                >
                  <Phone className="h-4 w-4 text-[#9C7D43]" aria-hidden="true" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#102C46]/18 bg-white px-4 py-2.5 text-[13.5px] font-medium text-[#102C46] whitespace-nowrap transition-colors hover:border-[#102C46]/40 hover:bg-[#EAF5FA]/50"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#9C7D43]" />
                  <span>Quick WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: interactive validated booking form OR real WhatsApp handoff panel */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white p-6 sm:p-9 lg:p-10 shadow-[var(--shadow-card)]">
              {preparedRequest ? (
                <div data-testid="booking-handoff" className="space-y-6">
                  <div className="flex items-start gap-3.5 rounded-xl bg-[#EAF5FA] p-4 sm:p-5 border border-[#102C46]/12">
                    <CalendarClock
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#7B602F]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-serif text-[21px] font-medium text-[#102C46]">
                        Request Prepared — Not Yet Confirmed
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-[1.6] text-[#3A4D60]">
                        This website does not auto-book clinic slots. Click{' '}
                        <span className="font-semibold text-[#102C46]">Send via WhatsApp</span>{' '}
                        below to transmit your request to {CLINIC_INFO.name} (
                        <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>) for
                        confirmation.
                      </p>
                    </div>
                  </div>

                  {/* Summary of entered details */}
                  <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-y border-[#102C46]/10 py-5 text-[13.5px]">
                    <div>
                      <dt className="text-[#5A6D80]">Patient Name</dt>
                      <dd className="mt-0.5 font-medium text-[#102C46]">
                        {preparedRequest.values.patientName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#5A6D80]">Phone Number</dt>
                      <dd className="mt-0.5 font-medium tabular-nums text-[#102C46]">
                        {preparedRequest.values.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#5A6D80]">Preferred Date</dt>
                      <dd className="mt-0.5 font-medium text-[#102C46]">
                        {formatReadableDate(preparedRequest.values.preferredDate)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#5A6D80]">Preferred Time</dt>
                      <dd className="mt-0.5 font-medium text-[#102C46]">
                        {preparedRequest.values.preferredTime}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-[#5A6D80]">Treatment Enquiry</dt>
                      <dd className="mt-0.5 font-medium text-[#102C46]">
                        {preparedRequest.values.treatment}
                      </dd>
                    </div>
                  </dl>

                  {/* Pre-formatted WhatsApp message preview */}
                  <div>
                    <p className="text-[12.5px] font-medium text-[#5A6D80]">
                      Prepared WhatsApp Message
                    </p>
                    <pre className="mt-2 whitespace-pre-wrap rounded-xl bg-[#F5F7FA] p-4 font-sans text-[13px] leading-[1.65] text-[#102C46] border border-[#102C46]/8">
                      {preparedRequest.message}
                    </pre>
                  </div>

                  {/* Primary real handoff actions */}
                  <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                    <a
                      href={preparedRequest.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#102C46] px-6 py-3 text-[14.5px] font-semibold text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#1B3E5E]"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-[#DFC89A]" />
                      <span>Send via WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#102C46]/20 bg-white px-5 py-3 text-[14px] font-medium text-[#102C46] whitespace-nowrap transition-colors hover:bg-[#F5F7FA]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#7B602F]" aria-hidden="true" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#7B602F]" aria-hidden="true" />
                          <span>Copy Request</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#102C46]/8 pt-4 text-[13px]">
                    <button
                      type="button"
                      onClick={() => setPreparedRequest(null)}
                      className="inline-flex items-center gap-1.5 font-medium text-[#102C46] hover:text-[#7B602F] transition-colors"
                    >
                      <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit Request Details</span>
                    </button>

                    <div className="flex items-center gap-5">
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="font-medium text-[#3A4D60] hover:text-[#102C46] transition-colors"
                      >
                        Call {CLINIC_INFO.phoneDisplay}
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="text-[#5A6D80] hover:text-[#102C46] transition-colors"
                      >
                        Start New Request
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-[#102C46]/8 pb-5">
                    <h3 className="font-serif text-[23px] font-medium text-[#102C46]">
                      Book an Appointment
                    </h3>
                    <p className="mt-1 text-[13.5px] text-[#5A6D80]">
                      Fields marked with <span className="text-[#9C7D43]">*</span> are required to
                      prepare your request.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Patient Name */}
                    <div>
                      <label
                        htmlFor="booking-patientName"
                        className="block text-[13.5px] font-medium text-[#102C46]"
                      >
                        Patient Name <span className="text-[#9C7D43]">*</span>
                      </label>
                      <input
                        id="booking-patientName"
                        name="patientName"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.patientName}
                        onChange={(e) => handleChange('patientName', e.target.value)}
                        placeholder="Full name"
                        aria-invalid={Boolean(errors.patientName)}
                        aria-describedby={errors.patientName ? 'error-patientName' : undefined}
                        className={`${inputBaseClass} ${
                          errors.patientName ? 'border-[#9F2B2B]' : 'border-[#102C46]/18'
                        }`}
                      />
                      {errors.patientName && (
                        <p
                          id="error-patientName"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-[#9F2B2B]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.patientName}</span>
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-[13.5px] font-medium text-[#102C46]"
                      >
                        Phone Number <span className="text-[#9C7D43]">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="e.g., 079082 26319"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        className={`${inputBaseClass} tabular-nums ${
                          errors.phone ? 'border-[#9F2B2B]' : 'border-[#102C46]/18'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="error-phone"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-[#9F2B2B]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Preferred Date */}
                    <div>
                      <label
                        htmlFor="booking-preferredDate"
                        className="block text-[13.5px] font-medium text-[#102C46]"
                      >
                        Preferred Date <span className="text-[#9C7D43]">*</span>
                      </label>
                      <input
                        id="booking-preferredDate"
                        name="preferredDate"
                        type="date"
                        min={todayIso}
                        required
                        value={values.preferredDate}
                        onChange={(e) => handleChange('preferredDate', e.target.value)}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={errors.preferredDate ? 'error-preferredDate' : undefined}
                        className={`${inputBaseClass} tabular-nums ${
                          errors.preferredDate ? 'border-[#9F2B2B]' : 'border-[#102C46]/18'
                        }`}
                      />
                      {errors.preferredDate && (
                        <p
                          id="error-preferredDate"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-[#9F2B2B]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.preferredDate}</span>
                        </p>
                      )}
                    </div>

                    {/* Preferred Time */}
                    <div>
                      <label
                        htmlFor="booking-preferredTime"
                        className="block text-[13.5px] font-medium text-[#102C46]"
                      >
                        Preferred Time <span className="text-[#9C7D43]">*</span>
                      </label>
                      <select
                        id="booking-preferredTime"
                        name="preferredTime"
                        required
                        value={values.preferredTime}
                        onChange={(e) => handleChange('preferredTime', e.target.value)}
                        aria-invalid={Boolean(errors.preferredTime)}
                        aria-describedby={errors.preferredTime ? 'error-preferredTime' : undefined}
                        className={`${inputBaseClass} ${
                          errors.preferredTime ? 'border-[#9F2B2B]' : 'border-[#102C46]/18'
                        }`}
                      >
                        <option value="">Select preferred time window</option>
                        {PREFERRED_TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.preferredTime && (
                        <p
                          id="error-preferredTime"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-[#9F2B2B]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.preferredTime}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Type of Dental Treatment */}
                  <div>
                    <label
                      htmlFor="booking-treatment"
                      className="block text-[13.5px] font-medium text-[#102C46]"
                    >
                      Type of Dental Treatment <span className="text-[#9C7D43]">*</span>
                    </label>
                    <select
                      id="booking-treatment"
                      name="treatment"
                      required
                      value={values.treatment}
                      onChange={(e) => handleChange('treatment', e.target.value)}
                      aria-invalid={Boolean(errors.treatment)}
                      aria-describedby={errors.treatment ? 'error-treatment' : undefined}
                      className={`${inputBaseClass} ${
                        errors.treatment ? 'border-[#9F2B2B]' : 'border-[#102C46]/18'
                      }`}
                    >
                      <option value="">Select a dental service</option>
                      {DENTAL_SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="Other Dental Enquiry">Other Dental Enquiry</option>
                    </select>
                    {errors.treatment && (
                      <p
                        id="error-treatment"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-[#9F2B2B]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.treatment}</span>
                      </p>
                    )}
                  </div>

                  {/* Additional Message */}
                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-[13.5px] font-medium text-[#102C46]"
                    >
                      Additional Message{' '}
                      <span className="font-normal text-[#5A6D80]">(Optional)</span>
                    </label>
                    <textarea
                      id="booking-message"
                      name="message"
                      rows={3}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Briefly describe any concern, question, or preference..."
                      className="mt-2 block w-full rounded-xl border border-[#102C46]/18 bg-white px-4 py-3 text-[14.5px] text-[#102C46] placeholder:text-[#5A6D80]/65 transition-colors duration-150 focus:border-[#102C46] focus:outline-none focus:ring-2 focus:ring-[#C6A66B]/35 resize-y"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#102C46] px-6 py-3.5 text-[15px] font-semibold text-white transition-all duration-200 hover:bg-[#1B3E5E] active:scale-[0.99] shadow-[0_12px_28px_-14px_rgba(16,44,70,0.65)]"
                    >
                      <Send className="h-4 w-4 text-[#DFC89A]" aria-hidden="true" />
                      <span>Submit Appointment Request</span>
                    </button>
                    <p className="mt-3 text-center text-[12px] leading-[1.55] text-[#5A6D80]">
                      Generates a direct WhatsApp message for {CLINIC_INFO.phoneDisplay}. No
                      booking is confirmed until the clinic replies.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
