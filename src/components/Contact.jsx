import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

const SMTP_RECEIVER_EMAIL = 'narayanansankar026@gmail.com';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState(null);
  // submitState: { type: 'success' | 'warning' | 'error', title: string, detail: string, showMailto?: boolean }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitState(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      let data = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (response.ok && data.ok) {
        setSubmitState({
          type: 'success',
          title: 'Message Sent Successfully',
          detail:
            data.message ||
            `Your message has been delivered to ${SMTP_RECEIVER_EMAIL}.`,
        });
        setFormData(INITIAL_FORM);
      } else if (data.code === 'SMTP_NOT_CONFIGURED' || response.status === 503) {
        setSubmitState({
          type: 'warning',
          title: 'SMTP App Password Not Configured Yet',
          detail:
            data.message ||
            'Add your Gmail App Password to SMTP_PASS in .env and restart the server to send emails directly.',
          showMailto: true,
        });
      } else {
        setSubmitState({
          type: 'error',
          title: 'Unable to Send Message',
          detail:
            data.message ||
            'The SMTP server returned an error. Please check your configuration or use the email button below.',
          showMailto: true,
        });
      }
    } catch {
      setSubmitState({
        type: 'warning',
        title: 'SMTP Backend Server Unreachable',
        detail:
          'Start the backend SMTP server (npm run dev) with your Gmail App Password in .env, or send directly via your email app below.',
        showMailto: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${SMTP_RECEIVER_EMAIL}?subject=${encodeURIComponent(
    formData.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Sankara Narayanan,\n\nName: ${formData.name || 'Visitor'}\nEmail: ${
      formData.email || ''
    }\n\n${formData.message || ''}`
  )}`;

  const contactItems = [
    {
      label: 'Email',
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'Phone',
      value: PROFILE.phone,
      href: PROFILE.phoneHref,
      icon: Phone,
      external: false,
    },
    {
      label: 'Location',
      value: PROFILE.location,
      href: null,
      icon: MapPin,
      external: false,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/s-s-sankara-narayanan-s-m',
      href: PROFILE.linkedinUrl,
      icon: Linkedin,
      external: true,
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-sky-400 mb-3">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Let&apos;s Connect and Build Something Great!
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            I&apos;m always interested in learning opportunities, internships, collaborations, and exciting software development projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {contactItems.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="flex items-center gap-4 min-w-0">
                  <div className="h-12 w-12 shrink-0 rounded-2xl bg-gradient-to-br from-blue-600/15 to-violet-600/15 dark:from-blue-500/20 dark:to-violet-500/20 border border-blue-500/25 flex items-center justify-center text-blue-600 dark:text-sky-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {item.label}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate mt-0.5">
                      {item.value}
                    </p>
                  </div>
                  {item.external && (
                    <ExternalLink className="h-4 w-4 text-slate-400 ml-auto shrink-0" />
                  )}
                </div>
              );

              if (item.href) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="glass-card rounded-2xl p-5 hover:border-blue-500/45 hover:-translate-y-0.5 transition-all duration-200 block"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div key={item.label} className="glass-card rounded-2xl p-5">
                  {content}
                </div>
              );
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full rounded-xl px-4 py-3 text-sm bg-white/80 dark:bg-slate-950/60 border border-slate-900/15 dark:border-white/15 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl px-4 py-3 text-sm bg-white/80 dark:bg-slate-950/60 border border-slate-900/15 dark:border-white/15 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-subject"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Internship / Software Collaboration"
                className="w-full rounded-xl px-4 py-3 text-sm bg-white/80 dark:bg-slate-950/60 border border-slate-900/15 dark:border-white/15 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className="w-full rounded-xl px-4 py-3 text-sm bg-white/80 dark:bg-slate-950/60 border border-slate-900/15 dark:border-white/15 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-y"
              />
            </div>

            {submitState && (
              <div
                role="status"
                className={`rounded-2xl p-4 text-sm space-y-2.5 border ${
                  submitState.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
                    : submitState.type === 'error'
                      ? 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-200'
                      : 'bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-200'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {submitState.type === 'success' ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle
                      className={`h-5 w-5 shrink-0 mt-0.5 ${
                        submitState.type === 'error'
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-amber-600 dark:text-amber-400'
                      }`}
                    />
                  )}
                  <div>
                    <p className="font-semibold">{submitState.title}</p>
                    <p className="text-xs sm:text-sm opacity-90 mt-0.5">
                      {submitState.detail}
                    </p>
                  </div>
                </div>
                {submitState.showMailto && (
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-600 text-white text-xs sm:text-sm font-semibold hover:bg-amber-700 transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Open Pre-filled Email to {SMTP_RECEIVER_EMAIL}</span>
                  </a>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 transition-all cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
