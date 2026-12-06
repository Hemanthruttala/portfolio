
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const EMAILJS_SERVICE_ID = 'service_axk3iju';
const EMAILJS_TEMPLATE_ID = 'template_1svt39s';
const EMAILJS_PUBLIC_KEY = 'fca1e3f4-77ed-4c8f-b549-51afb19b65b1';

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Name is required.')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required.')
    .email('Please enter a valid email address.'),
  subject: z
    .string()
    .trim()
    .min(1, 'Subject is required.')
    .max(150, 'Subject must be 150 characters or fewer.'),
  message: z
    .string()
    .trim()
    .min(1, 'Message is required.')
    .max(2000, 'Message must be 2000 characters or fewer.'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [sendError, setSendError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSending(true);
    setSendError('');

    try {
      const response = await fetch(
        'https://api.emailjs.com/api/v1.0/email/send',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            service_id: EMAILJS_SERVICE_ID,
            template_id: EMAILJS_TEMPLATE_ID,
            user_id: EMAILJS_PUBLIC_KEY,
            template_params: {
              name: data.name,
              email: data.email,
              subject: data.subject,
              message: data.message,
              time: new Date().toLocaleString(),
            },
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Email could not be sent.');
      }

      setIsSubmitted(true);
      reset();
    } catch (error) {
      console.error('EmailJS error:', error);
      setSendError(
        'Sorry, your message could not be sent. Please try again later or contact me directly by email.'
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setSendError('');
    reset();
  };

  return (
    <div className="rounded-2xl border border-blue-200/80 light-glass p-6 sm:p-8 glass-card dark:border-white/10 dark:bg-none dark:bg-navy-900/60">
      <h3 className="text-xl font-bold text-navy-900 dark:text-white">
        Send a Message
      </h3>

      <p className="mt-1.5 text-sm text-navy-600 dark:text-slate-400">
        Have an opportunity or question? Send me a message directly.
      </p>

      {isSubmitted ? (
        <div
          role="status"
          className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-sm text-slate-800 dark:text-slate-200"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500"
              aria-hidden="true"
            />

            <div className="space-y-3">
              <p className="font-semibold text-emerald-700 dark:text-emerald-300">
                Message sent successfully!
              </p>

              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Thank you for reaching out. Your message has been delivered,
                and I will get back to you as soon as possible.
              </p>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/5"
              >
                Send Another Message
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mt-6 space-y-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Name */}
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
              >
                Name
              </label>

              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                {...register('name')}
                className="w-full rounded-xl border border-slate-300/90 bg-white/90 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-electric-blue focus:outline-none dark:border-white/15 dark:bg-navy-950/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-electric-cyan"
              />

              {errors.name && (
                <p
                  id="contact-name-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
              >
                Email
              </label>

              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                {...register('email')}
                className="w-full rounded-xl border border-slate-300/90 bg-white/90 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-electric-blue focus:outline-none dark:border-white/15 dark:bg-navy-950/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-electric-cyan"
              />

              {errors.email && (
                <p
                  id="contact-email-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          {/* Subject */}
          <div>
            <label
              htmlFor="contact-subject"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
            >
              Subject
            </label>

            <input
              id="contact-subject"
              type="text"
              placeholder="Internship opportunity, collaboration, or question"
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              {...register('subject')}
              className="w-full rounded-xl border border-slate-300/90 bg-white/90 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-electric-blue focus:outline-none dark:border-white/15 dark:bg-navy-950/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-electric-cyan"
            />

            {errors.subject && (
              <p
                id="contact-subject-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.subject.message}
              </p>
            )}
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
            >
              Message
            </label>

            <textarea
              id="contact-message"
              rows={4}
              placeholder="Write your message here..."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              {...register('message')}
              className="w-full resize-y rounded-xl border border-slate-300/90 bg-white/90 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-electric-blue focus:outline-none dark:border-white/15 dark:bg-navy-950/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-electric-cyan"
            />

            {errors.message && (
              <p
                id="contact-message-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.message.message}
              </p>
            )}
          </div>

          {sendError && (
            <div
              role="alert"
              className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <p>{sendError}</p>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isSending}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-electric-blue to-electric-violet px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-violet-500/25 hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100 sm:w-auto"
          >
            {isSending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending Message...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                <span>Send Message</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
