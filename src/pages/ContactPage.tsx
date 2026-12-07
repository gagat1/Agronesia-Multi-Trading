import React, { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { COMPANY_CONTACT_INFO, PageRoute } from '../data/agronesiaData';

interface ContactPageProps {
  onNavigate: (route: PageRoute, hash?: string, query?: string) => void;
  searchQuery?: string;
}

const CATEGORIES = [
  'Product',
  'Trading',
  'Project',
  'Partnership',
  'Other',
] as const;

type InquiryCategory = (typeof CATEGORIES)[number];

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  category: InquiryCategory;
  message: string;
  privacyConsent: boolean;
  website: string; // hidden honeypot
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  searchQuery = '',
}) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    category: 'Product',
    message: '',
    privacyConsent: false,
    website: '',
  });
  const [topicContext, setTopicContext] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submissionSuccess, setSubmissionSuccess] = useState<{
    referenceId: string;
    message: string;
    category: string;
  } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(searchQuery);
    const catParam = params.get('category');
    const topicParam = params.get('topic');

    if (
      catParam &&
      CATEGORIES.includes(catParam as InquiryCategory)
    ) {
      setForm((prev) => ({
        ...prev,
        category: catParam as InquiryCategory,
      }));
    }
    if (topicParam) {
      setTopicContext(topicParam);
      setForm((prev) =>
        prev.message.trim() === ''
          ? {
              ...prev,
              message: `Inquiry regarding: ${topicParam}\n\n`,
            }
          : prev,
      );
    }
  }, [searchQuery]);

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    const phoneDigits = form.phone.replace(/[\s\-().+]/g, '');
    if (!/^\d{7,16}$/.test(phoneDigits)) {
      errors.phone = 'Please enter a valid WhatsApp or phone number (7–16 digits).';
    }
    if (form.message.trim().length < 10) {
      errors.message = 'Please include at least 10 characters describing your inquiry.';
    }
    if (!form.privacyConsent) {
      errors.privacyConsent = 'Please confirm the privacy consent checkbox before sending.';
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          category: form.category,
          topic: topicContext || undefined,
          message: form.message.trim(),
          privacyConsent: form.privacyConsent,
          website: form.website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        message?: string;
        category?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(
          data.error ||
            'We could not submit your inquiry right now. Please try again or reach out using our official business contact details once confirmed.',
        );
        return;
      }

      setSubmissionSuccess({
        referenceId: data.referenceId || 'RECEIVED',
        message:
          data.message ||
          'Your inquiry has been received by Agronesia Multi Trading.',
        category: data.category || form.category,
      });
      setForm({
        fullName: '',
        email: '',
        phone: '',
        category: 'Product',
        message: '',
        privacyConsent: false,
        website: '',
      });
      setTopicContext('');
    } catch {
      setServerError(
        'Connection error while sending your inquiry. Please verify your network connection and try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#f1efdf]">
      {/* Page Hero */}
      <section className="bg-[#07503f] text-white on-dark py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#e8fe85] mb-4">
            Contact Us
          </p>
          <h1 className="font-editorial font-light text-[44px] sm:text-[62px] leading-[1.04] tracking-[-0.014em] text-white text-balance max-w-[16ch]">
            Let&apos;s Grow Together.
          </h1>
          <p className="mt-5 text-[18px] leading-[1.58] text-white/85 max-w-[58ch]">
            Every agricultural opportunity begins with a connection. Whether you
            are looking for agricultural products, exploring a business
            partnership, developing a production system, or discussing a trading
            opportunity, we welcome the chance to hear from you.
          </p>
        </div>
      </section>

      {/* Form & Contact Info Grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#e6ecd5] rounded-[20px] p-7 sm:p-8 space-y-6">
              <div>
                <h2 className="font-editorial font-medium text-[30px] leading-[1.15] text-[#212529]">
                  Start a Conversation
                </h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#353535]">
                  Reach our team directly by email or submit your requirements
                  using the business inquiry form.
                </p>
              </div>

              <dl className="space-y-4 text-[14px]">
                <div className="bg-white rounded-[14px] p-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-[#07503f]">
                    Company Address
                  </dt>
                  <dd className="mt-1 text-[#212529] font-medium">
                    {COMPANY_CONTACT_INFO.address}
                  </dd>
                </div>

                <div className="bg-white rounded-[14px] p-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-[#07503f]">
                    Official Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${COMPANY_CONTACT_INFO.email}`}
                      className="text-[#123b65] hover:text-[#07503f] font-medium underline break-all"
                    >
                      {COMPANY_CONTACT_INFO.email}
                    </a>
                  </dd>
                </div>

                <div className="bg-white rounded-[14px] p-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-[#07503f]">
                    WhatsApp &amp; Social Media
                  </dt>
                  <dd className="mt-1 text-[#6d6d6d] text-[13px]">
                    {COMPANY_CONTACT_INFO.whatsappPlaceholder}
                  </dd>
                  <dd className="mt-1 text-[#6d6d6d] text-[13px]">
                    {COMPANY_CONTACT_INFO.socialPlaceholder}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[24px] p-7 sm:p-10 border border-[#c3cda7]/60">
              {submissionSuccess ? (
                <div
                  className="py-8 space-y-5"
                  role="status"
                  aria-live="polite"
                >
                  <div className="w-12 h-12 rounded-full bg-[#e6ecd5] text-[#07503f] inline-flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#07503f] tabular-nums">
                      Reference: {submissionSuccess.referenceId} · Category:{' '}
                      {submissionSuccess.category}
                    </p>
                    <h2 className="font-editorial font-medium text-[34px] leading-[1.12] text-[#212529]">
                      Inquiry Received by Server
                    </h2>
                    <p className="text-[16px] leading-[1.6] text-[#353535] max-w-[52ch]">
                      {submissionSuccess.message}
                    </p>
                  </div>
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => setSubmissionSuccess(null)}
                      className="rounded-full bg-[#07503f] text-white px-6 py-3 text-[14px] font-medium hover:bg-[#123b65] transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="mb-2">
                    <h2 className="font-editorial font-medium text-[32px] leading-[1.15] text-[#212529]">
                      Business Inquiry Form
                    </h2>
                    {topicContext && (
                      <p className="mt-1 text-xs font-medium text-[#07503f]">
                        Topic selected: {topicContext}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-[16px] bg-[#fceace] border border-[#353535]/20 p-4 flex items-start gap-3 text-[14px] text-[#212529]"
                    >
                      <AlertCircle className="w-5 h-5 text-[#212529] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Unable to send inquiry</p>
                        <p className="mt-0.5 text-[#353535]">{serverError}</p>
                      </div>
                    </div>
                  )}

                  {/* Honeypot field hidden from human users */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website-field">Website</label>
                    <input
                      id="website-field"
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, website: e.target.value }))
                      }
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[13px] font-medium text-[#212529] mb-2"
                      >
                        Full name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            fullName: e.target.value,
                          }))
                        }
                        placeholder="Your full name"
                        className="w-full rounded-[33px] bg-white border border-[#c3cda7] px-5 py-3 text-[15px] text-[#212529] placeholder:text-[#6d6d6d] focus:border-[#07503f] focus:outline-none"
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1.5 text-xs text-[#b91c1c]">
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[13px] font-medium text-[#212529] mb-2"
                      >
                        Email address <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="name@company.com"
                        className="w-full rounded-[33px] bg-white border border-[#c3cda7] px-5 py-3 text-[15px] text-[#212529] placeholder:text-[#6d6d6d] focus:border-[#07503f] focus:outline-none"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 text-xs text-[#b91c1c]">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[13px] font-medium text-[#212529] mb-2"
                      >
                        WhatsApp / phone <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        placeholder="+62 ..."
                        className="w-full rounded-[33px] bg-white border border-[#c3cda7] px-5 py-3 text-[15px] text-[#212529] placeholder:text-[#6d6d6d] focus:border-[#07503f] focus:outline-none"
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1.5 text-xs text-[#b91c1c]">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="category"
                        className="block text-[13px] font-medium text-[#212529] mb-2"
                      >
                        Inquiry category <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id="category"
                        name="category"
                        required
                        value={form.category}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            category: e.target.value as InquiryCategory,
                          }))
                        }
                        className="w-full rounded-[33px] bg-white border border-[#c3cda7] px-5 py-3 text-[15px] text-[#212529] focus:border-[#07503f] focus:outline-none"
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.category && (
                        <p className="mt-1.5 text-xs text-[#b91c1c]">
                          {fieldErrors.category}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[13px] font-medium text-[#212529] mb-2"
                    >
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Share your product requirements, target specifications, trading request, or project scope..."
                      className="w-full rounded-[20px] bg-white border border-[#c3cda7] px-5 py-3.5 text-[15px] text-[#212529] placeholder:text-[#6d6d6d] focus:border-[#07503f] focus:outline-none"
                    />
                    {fieldErrors.message && (
                      <p className="mt-1.5 text-xs text-[#b91c1c]">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.privacyConsent}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            privacyConsent: e.target.checked,
                          }))
                        }
                        className="mt-1 w-4 h-4 accent-[#07503f] rounded shrink-0"
                      />
                      <span className="text-[13px] leading-[1.55] text-[#353535]">
                        I agree to allow Agronesia Multi Trading to receive and
                        process the contact information provided above for
                        responding to this business inquiry, in accordance with
                        the{' '}
                        <button
                          type="button"
                          onClick={() => onNavigate('/privacy')}
                          className="underline text-[#07503f] hover:text-[#123b65] font-medium"
                        >
                          Privacy Policy
                        </button>
                        .
                      </span>
                    </label>
                    {fieldErrors.privacyConsent && (
                      <p className="mt-1.5 text-xs text-[#b91c1c]">
                        {fieldErrors.privacyConsent}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#07503f] text-white px-8 py-3.5 text-[15px] font-semibold tracking-[0.02em] whitespace-nowrap transition-colors duration-150 hover:bg-[#123b65] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <span>{submitting ? 'Sending Inquiry...' : 'Start a Conversation'}</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
