"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Input, Textarea, Checkbox, Button, LogoAnimated } from "@/components/ui";
import { useI18n } from "@/contexts/I18nContext";

interface FormData {
  name: string;
  email: string;
  message: string;
  acceptTerms: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  acceptTerms?: string;
}

/**
 * Contact Section - Formulário de Contato
 *
 * Containers conforme Figma:
 * - Mobile 375px: 390x984, layout vertical
 * - Tablet 720px: 720x1246, layout vertical
 * - Desktop 1440px: 1440x960, 2 colunas (480px cada)
 * - Desktop 1920px: 1920x960, 2 colunas (720px cada)
 * - Desktop 2440px: 2440x960, container central 1440px
 */
export function ContactSection() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
    acceptTerms: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = t.contact.errors.nameRequired;
    }

    if (!formData.email.trim()) {
      newErrors.email = t.contact.errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t.contact.errors.emailInvalid;
    }

    if (!formData.message.trim()) {
      newErrors.message = t.contact.errors.messageRequired;
    } else if (formData.message.trim().length < 10) {
      newErrors.message = t.contact.errors.messageMinLength;
    }

    if (!formData.acceptTerms) {
      newErrors.acceptTerms = t.contact.errors.termsRequired;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (!response.ok) {
        throw new Error('Erro ao enviar mensagem');
      }

      setIsSuccess(true);
      setFormData({ name: "", email: "", message: "", acceptTerms: false });
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitError(t.contact.errors.submitError || 'Erro ao enviar mensagem. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="contact-section relative bg-neutral-white"
    >
      {/* Container responsivo */}
      <div className="contact-container">
        <div className="contact-content">
          {/* Left Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="contact-form-wrapper"
          >
            {/* Tag with Logo */}
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/icons/logo-icon.svg"
                alt="The Clock"
                width={16}
                height={16}
                className="w-4 h-4"
              />
              <span className="text-[12px] leading-[15px] uppercase tracking-[0.3em] text-primary-purple font-medium">
                {t.contact.tag}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-[28px] leading-[37px] font-semibold text-neutral-black mb-8">
              {t.contact.title}
            </h2>

            {/* Success Message */}
            {isSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200 text-green-800"
              >
                {t.contact.form.success}
              </motion.div>
            )}

            {/* Error Message */}
            {submitError && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-800"
              >
                {submitError}
              </motion.div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label={t.contact.form.name}
                placeholder={t.contact.form.namePlaceholder}
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                error={errors.name}
              />

              <Input
                label={t.contact.form.email}
                type="email"
                placeholder={t.contact.form.emailPlaceholder}
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                error={errors.email}
              />

              <Textarea
                label={t.contact.form.message}
                placeholder={t.contact.form.messagePlaceholder}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                error={errors.message}
              />

              <Checkbox
                label={t.contact.form.terms}
                checked={formData.acceptTerms}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, acceptTerms: checked as boolean })
                }
                error={errors.acceptTerms}
              />

              {/* Botão Enviar - preto, full width, rounded-full */}
              <Button
                type="submit"
                variant="secondary"
                size="lg"
                isLoading={isSubmitting}
                className="w-full rounded-full"
              >
                {t.contact.form.submit}
              </Button>
            </form>

            {/* Contact Info */}
            <div className="mt-8">
              <p className="text-[12px] font-medium text-neutral-black mb-2">
                {t.contact.info.title}
              </p>
              <div className="flex flex-col gap-2">
                {/* Email */}
                <a
                  href="mailto:contato@theclock.com.br"
                  className="flex items-center gap-2 text-[14px] text-neutral-gray-700 hover:text-primary-purple transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M2 4L8 8L14 4M2 12H14V4H2V12Z"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  contato@theclock.com.br
                </a>

                {/* Phone */}
                <a
                  href="tel:+5541996346230"
                  className="flex items-center gap-2 text-[14px] text-neutral-gray-700 hover:text-primary-purple transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M2.4 3.2C2.4 2.76 2.76 2.4 3.2 2.4H4.92C5.29 2.4 5.61 2.65 5.7 3L6.31 5.22C6.4 5.54 6.3 5.89 6.04 6.11L4.97 7.02C5.9 8.86 7.38 10.36 9.24 11.28L10.16 10.22C10.37 9.96 10.71 9.86 11.03 9.94L13.26 10.55C13.61 10.65 13.86 10.97 13.86 11.34V13.06C13.86 13.5 13.5 13.86 13.06 13.86C7.17 13.86 2.4 9.09 2.4 3.2Z"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  (41) 99634-6230
                </a>
              </div>

              {/* Social Links */}
              <div className="mt-6">
                <p className="text-[12px] font-medium text-neutral-black mb-2">
                  {t.contact.info.social}
                </p>
                <div className="flex gap-3">
                  {/* Instagram */}
                  <motion.a
                    href="https://www.instagram.com/theclockturismoeeventos/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-black hover:text-primary-purple transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={t.aria.instagram}
                  >
                    <Image
                      src="/icons/icon-instagram.svg"
                      alt={t.aria.instagram}
                      width={16}
                      height={16}
                      className="w-4 h-4"
                    />
                  </motion.a>

                  {/* LinkedIn */}
                  <motion.a
                    href="https://www.linkedin.com/company/the-clock-eventos/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-black hover:text-primary-purple transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={t.aria.linkedin}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <rect
                        x="1"
                        y="1"
                        width="14"
                        height="14"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <path
                        d="M5 7V11M5 5V5.01M8 11V9C8 8.17 8.67 7.5 9.5 7.5C10.33 7.5 11 8.17 11 9V11M8 11V7"
                        stroke="currentColor"
                        strokeWidth="1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.a>

                  {/* WhatsApp */}
                  <motion.a
                    href="https://wa.me/5541996346230"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-black hover:text-primary-purple transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={t.aria.whatsapp}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M13.6 2.33C12.1 0.83 10.1 0 8 0C3.6 0 0 3.6 0 8C0 9.4 0.4 10.8 1.1 12L0 16L4.2 14.9C5.4 15.5 6.7 15.9 8 15.9C12.4 15.9 16 12.3 16 7.9C16 5.8 15.2 3.8 13.6 2.33ZM8 14.6C6.8 14.6 5.7 14.3 4.7 13.7L4.4 13.5L1.9 14.1L2.5 11.7L2.3 11.4C1.6 10.3 1.3 9.2 1.3 8C1.3 4.3 4.3 1.3 8 1.3C9.8 1.3 11.4 2 12.7 3.2C14 4.5 14.7 6.1 14.7 7.9C14.7 11.6 11.7 14.6 8 14.6ZM11.6 9.7C11.4 9.6 10.4 9.1 10.2 9C10 8.9 9.9 8.9 9.8 9.1C9.7 9.3 9.3 9.8 9.2 9.9C9.1 10 9 10 8.8 9.9C8.6 9.8 7.9 9.6 7.1 8.9C6.5 8.3 6 7.6 5.9 7.4C5.8 7.2 5.9 7.1 6 7C6.1 6.9 6.2 6.8 6.3 6.7C6.4 6.6 6.4 6.5 6.5 6.4C6.6 6.3 6.5 6.2 6.5 6.1C6.5 6 6 4.9 5.8 4.5C5.7 4.2 5.5 4.2 5.4 4.2H5.1C5 4.2 4.8 4.2 4.6 4.4C4.4 4.6 3.9 5.1 3.9 6.1C3.9 7.1 4.6 8.1 4.7 8.2C4.8 8.3 6 10.3 7.9 11.1C8.4 11.3 8.8 11.5 9.1 11.6C9.6 11.8 10.1 11.7 10.4 11.7C10.8 11.7 11.6 11.2 11.8 10.7C12 10.2 12 9.8 11.9 9.7C11.8 9.7 11.7 9.7 11.6 9.7Z"
                        fill="currentColor"
                      />
                    </svg>
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Logo THE CLOCK com animação */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="hidden lg:flex items-center justify-center contact-logo-wrapper"
          >
            <LogoAnimated />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
