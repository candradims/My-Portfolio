'use client';

import { useState } from 'react';
import { Check, Copy, EnvelopeSimple, Phone } from '@phosphor-icons/react';
import { PRIMARY_CONTACT_CTA } from '@/constants/layout';
import { PROFILE } from '@/data/profile';
import { sendContactMessage } from '@/services/contactService';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
  honey: '',
};

export function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (field, value, fallbackHref) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    } catch {
      window.location.href = fallbackHref;
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please include at least 10 characters about your project or role.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setSubmitError('');
      return;
    }

    setErrors({});
    setSubmitError('');
    setStatus('submitting');

    try {
      await sendContactMessage(formData);
      setStatus('success');
      setFormData(INITIAL_FORM);
    } catch (error) {
      setStatus('failed');
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to send your message right now. Please try emailing directly.',
      );
    }
  };

  const handleFieldChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === 'success' || status === 'error' || status === 'failed') {
      setStatus('idle');
      setSubmitError('');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              id="contact-heading"
              title="Contact"
              description="Send a direct email or use the form."
            />

            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#fcfdfe] px-4 py-3.5 dark:border-slate-800 dark:bg-[#101624]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-900 transition-colors hover:text-[#be1e2d] dark:text-slate-100 dark:hover:text-[#e03e4c]"
                >
                  <EnvelopeSimple size={18} weight="regular" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email, `mailto:${PROFILE.email}`)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check size={14} weight="regular" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} weight="regular" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#fcfdfe] px-4 py-3.5 dark:border-slate-800 dark:bg-[#101624]">
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-900 transition-colors hover:text-[#be1e2d] dark:text-slate-100 dark:hover:text-[#e03e4c]"
                >
                  <Phone size={18} weight="regular" />
                  <span>{PROFILE.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phone, PROFILE.phoneHref)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check size={14} weight="regular" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} weight="regular" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-slate-200 bg-[#fcfdfe] p-6 sm:p-8 dark:border-slate-800 dark:bg-[#101624]"
            >
              <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                value={formData.honey}
                onChange={handleFieldChange('honey')}
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-medium text-slate-900 dark:text-slate-100"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleFieldChange('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby="contact-name-help"
                    placeholder="Your name"
                    className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#be1e2d] focus:outline-none focus:ring-2 focus:ring-[#be1e2d]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-[#e03e4c] dark:focus:ring-[#e03e4c]/25"
                  />
                  <span id="contact-name-help" className="text-xs text-slate-600 dark:text-slate-400">
                    Your name or company name.
                  </span>
                  {errors.name ? (
                    <span role="alert" className="text-xs font-medium text-[#be1e2d] dark:text-[#f06672]">
                      {errors.name}
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-medium text-slate-900 dark:text-slate-100"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleFieldChange('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby="contact-email-help"
                    placeholder="name@company.com"
                    className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#be1e2d] focus:outline-none focus:ring-2 focus:ring-[#be1e2d]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-[#e03e4c] dark:focus:ring-[#e03e4c]/25"
                  />
                  <span id="contact-email-help" className="text-xs text-slate-600 dark:text-slate-400">
                    Used only to reply to your message.
                  </span>
                  {errors.email ? (
                    <span role="alert" className="text-xs font-medium text-[#be1e2d] dark:text-[#f06672]">
                      {errors.email}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <label
                  htmlFor="contact-message"
                  className="text-sm font-medium text-slate-900 dark:text-slate-100"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleFieldChange('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby="contact-message-help"
                  placeholder="Share details about the role, timeline, or project."
                  className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#be1e2d] focus:outline-none focus:ring-2 focus:ring-[#be1e2d]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-[#e03e4c] dark:focus:ring-[#e03e4c]/25"
                />
                <span id="contact-message-help" className="text-xs text-slate-600 dark:text-slate-400">
                  Delivered directly to {PROFILE.email}.
                </span>
                {errors.message ? (
                  <span role="alert" className="text-xs font-medium text-[#be1e2d] dark:text-[#f06672]">
                    {errors.message}
                  </span>
                ) : null}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#be1e2d] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9f1825] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#e03e4c] dark:hover:bg-[#c82d3b]"
                >
                  {status === 'submitting' ? 'Sending...' : PRIMARY_CONTACT_CTA}
                </button>

                {status === 'success' ? (
                  <p role="status" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                    <Check size={16} weight="bold" className="text-[#be1e2d] dark:text-[#e03e4c]" />
                    <span>Message sent directly to {PROFILE.email}.</span>
                  </p>
                ) : null}

                {status === 'failed' && submitError ? (
                  <p role="alert" className="text-sm font-medium text-[#be1e2d] dark:text-[#f06672]">
                    {submitError}
                  </p>
                ) : null}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
