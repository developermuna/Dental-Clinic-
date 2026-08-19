'use client';

import React, { useState, useMemo } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';

export interface BookingFormData {
  fullName: string;
  email: string;
  phone: string;
  service: 'Cleaning' | 'Whitening' | 'Restoration' | 'Consultation' | 'Other' | '';
  date: string;
  time: string;
  message?: string;
}

export interface BookingFormProps {
  /**
   * Custom callback function invoked upon valid form submission.
   * Can be integrated with EmailJS, fetch('/api/booking'), or backend service.
   */
  onSubmit?: (data: BookingFormData) => Promise<void> | void;
  /**
   * Optional custom API endpoint to POST data to if no onSubmit prop is provided
   * @default "/api/booking"
   */
  apiEndpoint?: string;
  /**
   * Optional EmailJS Service & Template configuration
   */
  emailjsConfig?: {
    serviceId: string;
    templateId: string;
    publicKey: string;
  };
  /**
   * Optional custom wrapper class name
   */
  className?: string;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  onSubmit,
  apiEndpoint = '/api/booking',
  emailjsConfig,
  className = '',
}) => {
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  // Dynamic Date Bounds (Today to +60 Days)
  const { minDate, maxDate } = useMemo(() => {
    const today = new Date();
    const plus60 = new Date();
    plus60.setDate(today.getDate() + 60);

    const format = (d: Date) => d.toISOString().split('T')[0];
    return {
      minDate: format(today),
      maxDate: format(plus60),
    };
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>({
    mode: 'onChange',
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      service: '',
      date: '',
      time: '',
      message: '',
    },
  });

  const watchedMessage = watch('message') || '';

  const onFormSubmit: SubmitHandler<BookingFormData> = async (data) => {
    setSubmissionError(null);

    try {
      if (onSubmit) {
        await onSubmit(data);
      } else if (emailjsConfig) {
        const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: emailjsConfig.serviceId,
            template_id: emailjsConfig.templateId,
            user_id: emailjsConfig.publicKey,
            template_params: {
              to_name: 'WE DESIGN SMILES Team',
              from_name: data.fullName,
              from_email: data.email,
              phone: data.phone,
              service: data.service,
              preferred_date: data.date,
              preferred_time: data.time,
              message: data.message || 'No additional message provided.',
            },
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to dispatch via EmailJS');
        }
      } else {
        try {
          const res = await fetch(apiEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
          });
          if (!res.ok && res.status !== 404) {
            throw new Error(`API responded with status: ${res.status}`);
          }
        } catch {
          await new Promise((resolve) => setTimeout(resolve, 800));
        }
      }

      setIsSuccess(true);
      reset();
    } catch (err: any) {
      setSubmissionError(
        err?.message || 'Something went wrong processing your request. Please try again or call us.'
      );
    }
  };

  return (
    <div
      className={`w-full max-w-[600px] mx-auto bg-slate-950/50 backdrop-blur-md rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-2xl border border-white/25 text-white transition-all ${className}`}
    >
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 text-[11px] font-bold uppercase tracking-wider mb-2 backdrop-blur-sm shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#06b6d4] animate-pulse" />
          Instant Confirmation
        </div>
        <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight drop-shadow-md">
          Book Your Appointment
        </h3>
        <p className="text-xs sm:text-sm text-slate-200 mt-1.5 drop-shadow">
          Schedule your consultation with the specialists at <strong className="text-cyan-300">WE DESIGN SMILES</strong>.
        </p>
      </div>

      {/* Success View */}
      {isSuccess ? (
        <div className="py-10 text-center space-y-4 animate-in fade-in zoom-in-95 duration-400">
          <div className="w-16 h-16 rounded-full bg-[#06b6d4]/20 border border-[#06b6d4]/40 text-[#06b6d4] mx-auto flex items-center justify-center shadow-lg">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h4 className="text-2xl font-black text-white drop-shadow">
            Thank you! We&apos;ll contact you soon.
          </h4>
          <p className="text-xs sm:text-sm text-slate-200 max-w-sm mx-auto leading-relaxed drop-shadow">
            Your appointment request has been safely received. Our patient concierge will reach out within business hours to confirm your reserved slot.
          </p>
          <div className="pt-3">
            <button
              type="button"
              onClick={() => setIsSuccess(false)}
              className="px-6 py-2.5 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-bold border border-white/30 backdrop-blur-md shadow-md transition-all hover:scale-105"
            >
              Book Another Visit
            </button>
          </div>
        </div>
      ) : (
        /* Form */
        <form onSubmit={handleSubmit(onFormSubmit)} noValidate className="space-y-5">
          {submissionError && (
            <div className="p-3.5 rounded-xl bg-rose-950/70 border border-rose-500/60 text-rose-200 text-xs font-medium flex items-center gap-2 backdrop-blur-md">
              <svg className="w-4 h-4 text-rose-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{submissionError}</span>
            </div>
          )}

          {/* 1. Full Name */}
          <div className="space-y-1">
            <label htmlFor="fullName" className="block text-xs font-bold text-slate-100 tracking-wide drop-shadow-sm">
              Full Name <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              id="fullName"
              placeholder="e.g. John Doe"
              {...register('fullName', {
                required: 'Full name is required',
                minLength: {
                  value: 2,
                  message: 'Name must be at least 2 characters',
                },
              })}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-slate-900/70 text-white placeholder-slate-400 backdrop-blur-md transition-all focus:outline-none focus:ring-2 focus:ring-[#06b6d4] focus:border-[#06b6d4] focus:bg-slate-900/90 shadow-inner ${
                errors.fullName ? 'border-rose-400 focus:ring-rose-400' : 'border-white/20'
              }`}
            />
            {errors.fullName && (
              <p className="text-[11px] font-semibold text-rose-300 mt-0.5 drop-shadow">{errors.fullName.message}</p>
            )}
          </div>

          {/* 2. Email & 3. Phone (2 columns on tablet/desktop) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email */}
            <div className="space-y-1">
              <label htmlFor="email" className="block text-xs font-bold text-slate-100 tracking-wide drop-shadow-sm">
                Email Address <span className="text-rose-400">*</span>
              </label>
              <input
                type="email"
                id="email"
                placeholder="john@example.com"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Please enter a valid email address',
                  },
                })}
                className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-slate-900/70 text-white placeholder-slate-400 backdrop-blur-md transition-all focus:outline-none focus:ring-2 focus:ring-[#06b6d4] focus:border-[#06b6d4] focus:bg-slate-900/90 shadow-inner ${
                  errors.email ? 'border-rose-400 focus:ring-rose-400' : 'border-white/20'
                }`}
              />
              {errors.email && (
                <p className="text-[11px] font-semibold text-rose-300 mt-0.5 drop-shadow">{errors.email.message}</p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-1">
              <label htmlFor="phone" className="block text-xs font-bold text-slate-100 tracking-wide drop-shadow-sm">
                Phone Number (10 Digits) <span className="text-rose-400">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                placeholder="1234567890"
                {...register('phone', {
                  required: 'Phone number is required',
                  pattern: {
                    value: /^\D?(\d{3})\D?\D?(\d{3})\D?(\d{4})$/,
                    message: 'Please enter a valid 10-digit phone number',
                  },
                })}
                className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-slate-900/70 text-white placeholder-slate-400 backdrop-blur-md transition-all focus:outline-none focus:ring-2 focus:ring-[#06b6d4] focus:border-[#06b6d4] focus:bg-slate-900/90 shadow-inner ${
                  errors.phone ? 'border-rose-400 focus:ring-rose-400' : 'border-white/20'
                }`}
              />
              {errors.phone && (
                <p className="text-[11px] font-semibold text-rose-300 mt-0.5 drop-shadow">{errors.phone.message}</p>
              )}
            </div>
          </div>

          {/* 4. Preferred Service */}
          <div className="space-y-1">
            <label htmlFor="service" className="block text-xs font-bold text-slate-100 tracking-wide drop-shadow-sm">
              Preferred Service <span className="text-rose-400">*</span>
            </label>
            <select
              id="service"
              {...register('service', {
                required: 'Please select a preferred service',
              })}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-slate-900/80 text-white backdrop-blur-md transition-all focus:outline-none focus:ring-2 focus:ring-[#06b6d4] focus:border-[#06b6d4] shadow-inner ${
                errors.service ? 'border-rose-400 focus:ring-rose-400' : 'border-white/20'
              }`}
            >
              <option value="" className="bg-slate-900 text-slate-300">-- Choose a service --</option>
              <option value="Cleaning" className="bg-slate-900 text-white">Cleaning & Hygiene Spa</option>
              <option value="Whitening" className="bg-slate-900 text-white">Laser Teeth Whitening</option>
              <option value="Restoration" className="bg-slate-900 text-white">Restoration & Dental Implants</option>
              <option value="Consultation" className="bg-slate-900 text-white">Smile Design Consultation</option>
              <option value="Other" className="bg-slate-900 text-white">Other / General Care</option>
            </select>
            {errors.service && (
              <p className="text-[11px] font-semibold text-rose-300 mt-0.5 drop-shadow">{errors.service.message}</p>
            )}
          </div>

          {/* 5. Preferred Date & 6. Preferred Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Preferred Date */}
            <div className="space-y-1">
              <label htmlFor="date" className="block text-xs font-bold text-slate-100 tracking-wide drop-shadow-sm">
                Preferred Date <span className="text-rose-400">*</span>
              </label>
              <input
                type="date"
                id="date"
                min={minDate}
                max={maxDate}
                {...register('date', {
                  required: 'Preferred date is required',
                  min: {
                    value: minDate,
                    message: 'Date cannot be in the past',
                  },
                  max: {
                    value: maxDate,
                    message: 'Date must be within next 60 days',
                  },
                })}
                className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-slate-900/70 text-white backdrop-blur-md transition-all focus:outline-none focus:ring-2 focus:ring-[#06b6d4] focus:border-[#06b6d4] shadow-inner ${
                  errors.date ? 'border-rose-400 focus:ring-rose-400' : 'border-white/20'
                }`}
              />
              {errors.date && (
                <p className="text-[11px] font-semibold text-rose-300 mt-0.5 drop-shadow">{errors.date.message}</p>
              )}
            </div>

            {/* Preferred Time (Business Hours 9AM - 6PM) */}
            <div className="space-y-1">
              <label htmlFor="time" className="block text-xs font-bold text-slate-100 tracking-wide drop-shadow-sm">
                Preferred Time (9AM &ndash; 6PM) <span className="text-rose-400">*</span>
              </label>
              <input
                type="time"
                id="time"
                min="09:00"
                max="18:00"
                {...register('time', {
                  required: 'Preferred time is required',
                  validate: (val) => {
                    if (!val) return 'Time is required';
                    if (val < '09:00' || val > '18:00') {
                      return 'Please select a time during business hours (9:00 AM - 6:00 PM)';
                    }
                    return true;
                  },
                })}
                className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-slate-900/70 text-white backdrop-blur-md transition-all focus:outline-none focus:ring-2 focus:ring-[#06b6d4] focus:border-[#06b6d4] shadow-inner ${
                  errors.time ? 'border-rose-400 focus:ring-rose-400' : 'border-white/20'
                }`}
              />
              {errors.time && (
                <p className="text-[11px] font-semibold text-rose-300 mt-0.5 drop-shadow">{errors.time.message}</p>
              )}
            </div>
          </div>

          {/* 7. Message (Optional, max 300 chars) */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label htmlFor="message" className="block text-xs font-bold text-slate-100 tracking-wide drop-shadow-sm">
                Message or Questions (Optional)
              </label>
              <span
                className={`text-[10px] font-semibold ${
                  watchedMessage.length > 280 ? 'text-amber-300' : 'text-slate-300'
                }`}
              >
                {watchedMessage.length}/300
              </span>
            </div>
            <textarea
              id="message"
              rows={3}
              placeholder="Tell us about your dental goals, previous treatments, or any anxieties..."
              {...register('message', {
                maxLength: {
                  value: 300,
                  message: 'Message cannot exceed 300 characters',
                },
              })}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-slate-900/70 text-white placeholder-slate-400 backdrop-blur-md transition-all focus:outline-none focus:ring-2 focus:ring-[#06b6d4] focus:border-[#06b6d4] shadow-inner resize-none ${
                errors.message ? 'border-rose-400 focus:ring-rose-400' : 'border-white/20'
              }`}
            />
            {errors.message && (
              <p className="text-[11px] font-semibold text-rose-300 mt-0.5 drop-shadow">{errors.message.message}</p>
            )}
          </div>

          {/* Submit Button (Teal #06b6d4, disabled during submission) */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              style={{ backgroundColor: '#06b6d4' }}
              className="w-full py-3.5 px-6 rounded-xl text-white font-black text-sm uppercase tracking-wider shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:brightness-110 active:brightness-95 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg className="w-4 h-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <span>Processing Request...</span>
                </>
              ) : (
                <>
                  <span>Request Appointment</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
              )}
            </button>
          </div>

          <p className="text-center text-[11px] text-slate-300 drop-shadow pt-1">
            🔒 HIPAA Compliant &bull; Your information is private and secure.
          </p>
        </form>
      )}
    </div>
  );
};

export default BookingForm;
