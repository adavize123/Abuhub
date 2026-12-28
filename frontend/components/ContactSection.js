/**
 * Contact Section Component
 * Contact form with validation, light theme
 */

'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { submitContactForm } from '../lib/api/client';
import { Mail, Phone, MapPin } from 'lucide-react';

const WHATSAPP_NUMBER = '2349016879145'; // 09016879145 in international format, no leading 0
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Abuhub, I'd like to talk about a project.")}`;

const contactPoints = [
  { icon: Mail, label: 'Email us', value: 'abuhubtech@outlook.com', href: 'mailto:abuhubtech@outlook.com' },
  { icon: Phone, label: 'Call / WhatsApp', value: '0901 687 9145', href: 'tel:+2349016879145' },
  { icon: MapPin, label: 'Based in', value: 'Abuja, Nigeria · working worldwide' },
];

export default function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onBlur' });

  const [isSuccess, setIsSuccess] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const onSubmit = async (data) => {
    try {
      await submitContactForm(data);
      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 4000);
    } catch (error) {
      console.error('Failed to submit contact form:', error);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-site">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow-studio mb-4">Let&apos;s talk</p>
          <h2 id="contact-title" className="heading-lg">
            Have a project in mind?
          </h2>
          <p className="lead mt-4">Tell us about it and we&apos;ll reply within one working day.</p>
        </div>

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-[18px]">
          {/* Contact info panel (navy) */}
          <div className="band-ink p-8 sm:p-10 flex flex-col">
            <h3 className="text-[1.75rem] leading-tight mb-3">Let&apos;s build together</h3>
            <p className="text-white/70 mb-8 leading-relaxed">
              A full brief or just an idea on a napkin: either way, we&apos;ll help you shape it into a plan.
            </p>
            <ul className="space-y-2 mb-8">
              {contactPoints.map((c) => {
                const inner = (
                  <>
                    <span className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 grid place-items-center flex-shrink-0">
                      <c.icon className="w-[18px] h-[18px] text-leaf" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white/50">{c.label}</span>
                      <span className="block text-white font-medium">{c.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a href={c.href} className="flex items-center gap-3 -mx-2 p-2 rounded-xl hover:bg-white/[0.05] transition-colors">
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-3 -mx-2 p-2">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base w-full mt-auto text-[#04150B] bg-[#25D366] hover:bg-[#1fbd5a]"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.77.46 3.5 1.33 5.02L2 22l5.1-1.34A9.95 9.95 0 0012.04 22c5.52 0 10-4.48 10-10s-4.48-10-10-10zm0 18.17c-1.6 0-3.17-.43-4.54-1.24l-.33-.19-3.03.8.81-2.95-.21-.3A8.17 8.17 0 013.87 12c0-4.5 3.66-8.17 8.17-8.17S20.21 7.5 20.21 12s-3.66 8.17-8.17 8.17zm4.48-6.12c-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.56.12-.17.25-.64.8-.78.96-.14.17-.29.19-.53.06-.25-.12-1.03-.38-1.96-1.21-.72-.65-1.21-1.44-1.35-1.69-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.36-.77-1.86-.2-.49-.41-.42-.56-.43-.14-.01-.31-.01-.47-.01-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.17 1.73 2.64 4.19 3.71.59.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.18.21-.58.21-1.08.14-1.18-.06-.1-.23-.16-.48-.28z" />
              </svg>
              Chat on WhatsApp
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          {/* Form */}
          <motion.form
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="card-studio p-7 sm:p-10 space-y-5"
          >
            {isSuccess && (
              <div role="status" className="bg-mint border border-brand-200 rounded-xl p-4 text-center">
                <p className="text-brand-700 font-semibold">✓ Message sent. We&apos;ll be in touch within one working day.</p>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-5">
              <motion.div variants={itemVariants}>
                <label htmlFor="contact-name" className="label-studio">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  aria-invalid={errors.name ? 'true' : 'false'}
                  {...register('name', {
                    required: 'Name is required',
                    minLength: { value: 2, message: 'Name must be at least 2 characters' },
                  })}
                  className="input-studio"
                  placeholder="Your name"
                />
                {errors.name && <p className="text-red-600 text-xs mt-2">{errors.name.message}</p>}
              </motion.div>

              <motion.div variants={itemVariants}>
                <label htmlFor="contact-email" className="label-studio">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    },
                  })}
                  className="input-studio"
                  placeholder="you@company.com"
                />
                {errors.email && <p className="text-red-600 text-xs mt-2">{errors.email.message}</p>}
              </motion.div>
            </div>

            <motion.div variants={itemVariants}>
              <label htmlFor="contact-service" className="label-studio">What do you need?</label>
              <select id="contact-service" {...register('serviceInterested')} className="input-studio">
                <option value="">Select a service</option>
                <option value="web_development">Web Development</option>
                <option value="app_development">App Development</option>
                <option value="ui_ux_design">UI/UX Design</option>
                <option value="data_analysis">Data Analysis</option>
                <option value="ai_training">AI Training</option>
                <option value="business_support">Business Support</option>
                <option value="other">Something else</option>
              </select>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label htmlFor="contact-message" className="label-studio">Message</label>
              <textarea
                id="contact-message"
                aria-invalid={errors.message ? 'true' : 'false'}
                {...register('message', {
                  required: 'Message is required',
                  minLength: { value: 10, message: 'Message must be at least 10 characters' },
                })}
                rows="5"
                className="input-studio resize-none"
                placeholder="What are you building, and by when?"
              />
              {errors.message && <p className="text-red-600 text-xs mt-2">{errors.message.message}</p>}
            </motion.div>

            <motion.button type="submit" disabled={isSubmitting} variants={itemVariants} className="w-full btn-pill-solid">
              {isSubmitting ? 'Sending…' : 'Send message'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
