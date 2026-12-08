import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { InstagramIcon } from '../components/BrandIcons';
import { buildWhatsAppUrl, siteConfig } from '../config/site';
import { services } from '../data/services';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/MotionPrimitives';

interface FormState {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  description: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  description?: string;
}

const SERVICE_OPTIONS = [...services.map((s) => s.title), 'General / Multiple Services'];

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (form.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = form.phone.replace(/\D/g, '');
  if (digits.length < 7) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }
  if (!form.service) {
    errors.service = 'Please select the service you are interested in.';
  }
  if (form.description.trim().length < 15) {
    errors.description =
      'Please share a short summary of your project (at least 15 characters).';
  }
  return errors;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = useMemo(() => {
    const param = searchParams.get('service');
    if (!param) return SERVICE_OPTIONS[0];
    const match = SERVICE_OPTIONS.find(
      (opt) => opt.toLowerCase() === param.toLowerCase()
    );
    return match ?? SERVICE_OPTIONS[0];
  }, [searchParams]);

  const [form, setForm] = useState<FormState>({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    service: initialService,
    description: '',
  });

  useEffect(() => {
    setForm((prev) => ({ ...prev, service: initialService }));
  }, [initialService]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMode, setSubmitMode] = useState<'idle' | 'ready' | 'endpoint-sent' | 'endpoint-error'>('idle');
  const [endpointErrorMsg, setEndpointErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const formattedBrief = useMemo(() => {
    return [
      'New Project Enquiry — Zentro Labs',
      `Name: ${form.name.trim()}`,
      `Business: ${form.businessName.trim() || 'Not specified'}`,
      `Email: ${form.email.trim()}`,
      `Phone / WhatsApp: ${form.phone.trim()}`,
      `Service Interested In: ${form.service}`,
      `Project Description: ${form.description.trim()}`,
    ].join('\n');
  }, [form]);

  const whatsappBriefUrl = useMemo(
    () => buildWhatsAppUrl(formattedBrief),
    [formattedBrief]
  );

  const quickWhatsappUrl = buildWhatsAppUrl(
    'Hello Zentro Labs, I have a project in mind and would like to connect.'
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setEndpointErrorMsg('');

    if (siteConfig.contact.formEndpoint) {
      setIsSubmitting(true);
      try {
        const res = await fetch(siteConfig.contact.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(form),
        });
        if (!res.ok) {
          throw new Error(`Submission returned status ${res.status}`);
        }
        setSubmitMode('endpoint-sent');
      } catch (err) {
        setEndpointErrorMsg(
          err instanceof Error
            ? err.message
            : 'Could not reach the configured submission endpoint.'
        );
        setSubmitMode('endpoint-error');
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // No backend configured: explicitly guide the user through the live WhatsApp / Email / Copy flow.
    setSubmitMode('ready');
  }

  async function handleCopyBrief() {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <SeoHead
        title="Contact Zentro Labs | Start a Project"
        description="Have a project in mind? Contact Zentro Labs in Pondicherry for website development, e-commerce, SEO, social media management, automation, or AI solutions."
        path="/contact"
      />

      <section className="bg-editorial-grid-dark border-b border-[#E9ECEF]/15 bg-[#212529] py-20 text-[#E9ECEF] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-widest text-[#FB5607] uppercase">
              Contact Zentro Labs
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-[#E9ECEF] sm:text-5xl lg:text-6xl">
              Have a Project in Mind? Let’s Build Something Great.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#E9ECEF]/75">
              Share your goals, timeline, or questions below. We will review your enquiry
              and follow up with practical next steps.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#E9ECEF] py-20 text-[#212529] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Form */}
            <Reveal className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-sm border border-[#212529]/15 bg-[#F4F6F8] p-7 sm:p-10"
              >
                <h2 className="font-display text-2xl font-bold text-[#212529]">
                  Project Enquiry Form
                </h2>
                <p className="mt-2 text-sm text-[#212529]/70">
                  Fill out your project brief to generate an instant WhatsApp enquiry or send
                  directly.
                </p>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs font-semibold tracking-wider text-[#212529] uppercase"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      placeholder="Your full name"
                      className="mt-2 w-full rounded-sm border border-[#212529]/25 bg-[#E9ECEF]/60 px-4 py-3 text-sm text-[#212529] placeholder:text-[#212529]/45 focus:border-[#FB5607] focus:outline-none"
                    />
                    {errors.name && (
                      <p id="error-name" className="mt-1.5 text-xs font-medium text-[#FB5607]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Business Name */}
                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block font-mono text-xs font-semibold tracking-wider text-[#212529] uppercase"
                    >
                      Business Name
                    </label>
                    <input
                      id="contact-business"
                      name="businessName"
                      type="text"
                      value={form.businessName}
                      onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                      placeholder="Your brand or company"
                      className="mt-2 w-full rounded-sm border border-[#212529]/25 bg-[#E9ECEF]/60 px-4 py-3 text-sm text-[#212529] placeholder:text-[#212529]/45 focus:border-[#FB5607] focus:outline-none"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs font-semibold tracking-wider text-[#212529] uppercase"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-sm border border-[#212529]/25 bg-[#E9ECEF]/60 px-4 py-3 text-sm text-[#212529] placeholder:text-[#212529]/45 focus:border-[#FB5607] focus:outline-none"
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-xs font-medium text-[#FB5607]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone / WhatsApp */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-mono text-xs font-semibold tracking-wider text-[#212529] uppercase"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      placeholder="+91 ..."
                      className="mt-2 w-full rounded-sm border border-[#212529]/25 bg-[#E9ECEF]/60 px-4 py-3 text-sm text-[#212529] placeholder:text-[#212529]/45 focus:border-[#FB5607] focus:outline-none"
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 text-xs font-medium text-[#FB5607]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Service Interested In */}
                <div className="mt-5">
                  <label
                    htmlFor="contact-service"
                    className="block font-mono text-xs font-semibold tracking-wider text-[#212529] uppercase"
                  >
                    Service Interested In *
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'error-service' : undefined}
                    className="mt-2 w-full rounded-sm border border-[#212529]/25 bg-[#E9ECEF]/60 px-4 py-3 text-sm text-[#212529] focus:border-[#FB5607] focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p id="error-service" className="mt-1.5 text-xs font-medium text-[#FB5607]">
                      {errors.service}
                    </p>
                  )}
                </div>

                {/* Project Description */}
                <div className="mt-5">
                  <label
                    htmlFor="contact-description"
                    className="block font-mono text-xs font-semibold tracking-wider text-[#212529] uppercase"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="contact-description"
                    name="description"
                    rows={5}
                    required
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'error-description' : undefined}
                    placeholder="Tell us about your business, what you want to build or improve, and any reference links."
                    className="mt-2 w-full rounded-sm border border-[#212529]/25 bg-[#E9ECEF]/60 px-4 py-3 text-sm text-[#212529] placeholder:text-[#212529]/45 focus:border-[#FB5607] focus:outline-none"
                  />
                  {errors.description && (
                    <p
                      id="error-description"
                      className="mt-1.5 text-xs font-medium text-[#FB5607]"
                    >
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="mt-7">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#FB5607] px-6 py-4 text-sm font-semibold tracking-wider text-[#E9ECEF] uppercase transition-colors hover:bg-[#FB5607]/90 disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {isSubmitting ? 'Preparing Enquiry...' : 'Prepare & Send Enquiry'}
                    </span>
                  </button>
                </div>

                {/* Result Panel — transparent WhatsApp / Email / Copy / Endpoint dispatch */}
                {submitMode !== 'idle' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-7 rounded-sm border border-[#8338EC]/40 bg-[#212529] p-6 text-[#E9ECEF]"
                  >
                    {submitMode === 'endpoint-sent' && (
                      <p className="font-display text-lg font-bold text-[#E9ECEF]">
                        Enquiry Sent Successfully
                      </p>
                    )}
                    {submitMode === 'ready' && (
                      <p className="font-display text-lg font-bold text-[#E9ECEF]">
                        Your Project Brief Is Ready to Send
                      </p>
                    )}
                    {submitMode === 'endpoint-error' && (
                      <p className="font-display text-lg font-bold text-[#FB5607]">
                        Endpoint Unavailable ({endpointErrorMsg}) — Send Directly Below
                      </p>
                    )}

                    <p className="mt-2 text-sm text-[#E9ECEF]/75">
                      {submitMode === 'endpoint-sent'
                        ? 'Your details were submitted. You can also message us directly on WhatsApp for faster coordination:'
                        : 'Send your formatted enquiry directly via WhatsApp or copy the brief below:'}
                    </p>

                    <pre className="mt-4 overflow-x-auto rounded-sm border border-[#E9ECEF]/15 bg-[#282D32] p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-[#E9ECEF]/85">
                      {formattedBrief}
                    </pre>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={whatsappBriefUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-sm bg-[#FB5607] px-5 py-3 text-xs font-semibold tracking-wider text-[#E9ECEF] uppercase transition-colors hover:bg-[#FB5607]/90"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      {siteConfig.contact.email && (
                        <a
                          href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                            `Project Enquiry: ${form.service}`
                          )}&body=${encodeURIComponent(formattedBrief)}`}
                          className="inline-flex items-center gap-2 rounded-sm border border-[#E9ECEF]/25 px-5 py-3 text-xs font-semibold tracking-wider text-[#E9ECEF] uppercase transition-colors hover:border-[#8338EC]"
                        >
                          <Mail className="h-4 w-4 text-[#8338EC]" aria-hidden="true" />
                          <span>Open in Email</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center gap-2 rounded-sm border border-[#E9ECEF]/25 px-4 py-3 text-xs font-semibold tracking-wider text-[#E9ECEF] uppercase transition-colors hover:border-[#FB5607]"
                      >
                        {copied ? (
                          <Check className="h-4 w-4 text-[#FB5607]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>{copied ? 'Copied Brief' : 'Copy Brief'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </Reveal>

            {/* Direct Channels & Social Links */}
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="space-y-6">
                <div className="rounded-sm border border-[#E9ECEF]/15 bg-[#212529] p-7 text-[#E9ECEF] sm:p-8">
                  <p className="font-mono text-xs font-semibold tracking-widest text-[#FB5607] uppercase">
                    Direct Channels
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold">
                    Connect With Zentro Labs
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#E9ECEF]/75">
                    Prefer a quick conversation? Reach us directly on WhatsApp or send your
                    project brief using the form.
                  </p>

                  <div className="mt-6 space-y-4">
                    <a
                      href={quickWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-sm bg-[#FB5607] px-5 py-4 text-sm font-semibold tracking-wider text-[#E9ECEF] uppercase transition-colors hover:bg-[#FB5607]/90"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <MessageCircle className="h-5 w-5" aria-hidden="true" />
                        <span>WhatsApp Enquiry</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <div className="rounded-sm border border-[#E9ECEF]/15 bg-[#282D32] p-4">
                      <div className="flex items-center gap-3">
                        <Mail className="h-4 w-4 text-[#8338EC]" aria-hidden="true" />
                        <span className="font-mono text-xs text-[#E9ECEF]/60 uppercase">
                          Business Email
                        </span>
                      </div>
                      {siteConfig.contact.email ? (
                        <a
                          href={`mailto:${siteConfig.contact.email}`}
                          className="mt-2 block text-sm font-medium text-[#E9ECEF] hover:text-[#FB5607]"
                        >
                          {siteConfig.contact.email}
                        </a>
                      ) : (
                        <p className="mt-2 font-mono text-xs text-[#E9ECEF]/70">
                          {siteConfig.contact.emailPlaceholder}
                        </p>
                      )}
                    </div>

                    <div className="rounded-sm border border-[#E9ECEF]/15 bg-[#282D32] p-4">
                      <div className="flex items-center gap-3">
                        <InstagramIcon className="h-4 w-4 text-[#FB5607]" />
                        <span className="font-mono text-xs text-[#E9ECEF]/60 uppercase">
                          Instagram
                        </span>
                      </div>
                      {siteConfig.social.instagramUrl ? (
                        <a
                          href={siteConfig.social.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#E9ECEF] hover:text-[#FB5607]"
                        >
                          <span>{siteConfig.social.instagramHandle}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <p className="mt-2 font-mono text-xs text-[#E9ECEF]/70">
                          {siteConfig.social.instagramHandle}
                        </p>
                      )}
                    </div>

                    <div className="rounded-sm border border-[#E9ECEF]/15 bg-[#282D32] p-4">
                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-[#8338EC]" aria-hidden="true" />
                        <span className="font-mono text-xs text-[#E9ECEF]/60 uppercase">
                          Location
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-medium text-[#E9ECEF]">
                        {siteConfig.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
