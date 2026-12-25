import { useState, type FormEvent } from 'react';
import { Check, Copy, Languages, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionReveal } from './MotionPrimitives';

type CopyField = 'phone' | 'email' | null;

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<CopyField>(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('Pharmacy Opportunity Inquiry');
  const [message, setMessage] = useState('');

  const handleCopy = async (text: string, field: Exclude<CopyField, null>) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const mailtoDraftHref = (() => {
    const cleanSubject = subject.trim() || 'Pharmacy Opportunity Inquiry';
    const greeting = senderName.trim() ? `Hello Vaishnavi,\n\n` : '';
    const signoff = senderName.trim() ? `\n\nRegards,\n${senderName.trim()}` : '';
    const body = `${greeting}${message.trim()}${signoff}`;
    const params = new URLSearchParams({
      subject: cleanSubject,
      body,
    });
    return `mailto:${PROFILE.email}?${params.toString()}`;
  })();

  const handleDraftSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const anchor = document.createElement('a');
    anchor.href = mailtoDraftHref;
    anchor.click();
  };

  return (
    <section
      id="contact"
      className="bg-white dark:bg-[#0F172A] py-16 sm:py-24 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Contact details & direct action buttons */}
          <SectionReveal className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <p className="text-sm font-medium text-[#0F766E] dark:text-teal-400">Contact</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Available for pharmacist, hospital &amp; pharma roles.
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-[50ch]">
                Reach out directly by phone or email for entry-level pharmacist, hospital pharmacy,
                or quality assurance opportunities.
              </p>
            </div>

            {/* Primary clickable buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#0B4F8A] dark:bg-sky-600 rounded-lg hover:bg-[#083D6B] dark:hover:bg-sky-500 transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call {PROFILE.phoneDisplay}
              </a>

              <a
                href={PROFILE.emailHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#0B4F8A] dark:text-sky-300 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg hover:border-[#0B4F8A] dark:hover:border-sky-400 hover:bg-[#E8F1F8]/40 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Send Email
              </a>
            </div>

            {/* Hairline contact detail rows */}
            <dl className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <Phone
                    className="w-4 h-4 text-[#0B4F8A] dark:text-sky-400 mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Phone
                    </dt>
                    <dd className="text-sm sm:text-base font-medium text-slate-900 dark:text-white tabular-nums">
                      <a
                        href={PROFILE.phoneHref}
                        className="hover:text-[#0B4F8A] dark:hover:text-sky-400 transition-colors"
                      >
                        {PROFILE.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check
                        className="w-3.5 h-3.5 text-[#0F766E] dark:text-teal-400"
                        aria-hidden="true"
                      />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <Mail
                    className="w-4 h-4 text-[#0B4F8A] dark:text-sky-400 mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Email
                    </dt>
                    <dd className="text-sm sm:text-base font-medium text-slate-900 dark:text-white truncate">
                      <a
                        href={PROFILE.emailHref}
                        className="hover:text-[#0B4F8A] dark:hover:text-sky-400 transition-colors"
                      >
                        {PROFILE.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check
                        className="w-3.5 h-3.5 text-[#0F766E] dark:text-teal-400"
                        aria-hidden="true"
                      />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 text-[#0B4F8A] dark:text-sky-400 mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Location
                  </dt>
                  <dd className="text-sm sm:text-base font-medium text-slate-900 dark:text-white">
                    {PROFILE.location}
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Languages
                  className="w-4 h-4 text-[#0B4F8A] dark:text-sky-400 mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Languages
                  </dt>
                  <dd className="text-sm sm:text-base font-medium text-slate-900 dark:text-white">
                    {PROFILE.languages}
                  </dd>
                </div>
              </div>
            </dl>
          </SectionReveal>

          {/* Direct email draft composer */}
          <SectionReveal delay={0.1} className="lg:col-span-6">
            <form
              onSubmit={handleDraftSubmit}
              className="bg-[#F8FAFC] dark:bg-[#111B2E] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5 transition-colors duration-200"
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  Compose a quick email
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  Prepares a pre-addressed message in your default email app.
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Hiring manager or recruiter name"
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-white dark:bg-[#0B1220] border border-slate-300 dark:border-slate-700 rounded-lg placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#0B4F8A] dark:focus:border-sky-400 focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-white dark:bg-[#0B1220] border border-slate-300 dark:border-slate-700 rounded-lg placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#0B4F8A] dark:focus:border-sky-400 focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role, hospital, or pharmaceutical organization."
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-white dark:bg-[#0B1220] border border-slate-300 dark:border-slate-700 rounded-lg placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#0B4F8A] dark:focus:border-sky-400 focus:outline-none transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#0B4F8A] dark:bg-sky-600 rounded-lg hover:bg-[#083D6B] dark:hover:bg-sky-500 transition-colors"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                Open Email Draft
              </button>
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
