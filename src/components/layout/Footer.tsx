"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useI18n } from "@/contexts/I18nContext";

interface FooterLink {
  label: string;
  href: string;
}

/**
 * Footer do site - Conforme Figma EXATO
 *
 * Dimensões:
 * - Mobile 375px: 390x700, container 358px, layout vertical
 * - Tablet 720px: 720x700, container 480px, layout vertical
 * - Desktop 1440px: 1440x180, container 960x84 centralizado
 * - Desktop 1920px: 1920x180, container 1440x84 centralizado
 * - Desktop 2440px: 2440x180, container 1440x84 centralizado
 *
 * Background: #EEEFEF
 *
 * Desktop Layout (2 linhas horizontais h:24 cada, gap:36):
 * - Linha 1: Logo (95x24) + Nav links + Social icons (64x16)
 * - Linha 2: © 2025 The Clock + Legal links
 *
 * Mobile/Tablet Layout (vertical):
 * - Frame 60: Logo + Nav vertical (gap:24) + Social icons
 * - Frame 64: Legal vertical + Copyright
 */
export function Footer() {
  const { t } = useI18n();

  const navLinks: FooterLink[] = [
    { label: t.footer.nav.home, href: "#home" },
    { label: t.footer.nav.about, href: "#about" },
    { label: t.footer.nav.services, href: "#services" },
    { label: t.footer.nav.dmc, href: "#dmc" },
    { label: t.footer.nav.contact, href: "#contact" },
  ];

  const legalLinks: FooterLink[] = [
    { label: t.footer.legal.terms, href: "/termos" },
    { label: t.footer.legal.privacy, href: "/privacidade" },
    { label: t.footer.legal.cookies, href: "/cookies" },
  ];

  const handleNavClick = (href: string) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* Desktop Layout - 2 linhas horizontais (lg+) */}
        <div className="footer-desktop">
          {/* Linha 1: Logo + Nav + Social */}
          <div className="footer-row">
            {/* Logo THE CLOCK */}
            <Image
              src="/images/logo-the-clock-black.svg"
              alt="The Clock"
              width={95}
              height={24}
              className="w-[95px] h-6"
            />

            {/* Navigation Links */}
            <nav className="footer-nav">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="footer-link"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Social Icons */}
            <div className="footer-social">
              <motion.a
                href="https://www.instagram.com/theclockturismoeeventos/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label={t.aria.instagram}
              >
                <Image
                  src="/icons/icon-instagram-footer.svg"
                  alt="Instagram"
                  width={16}
                  height={16}
                  className="w-4 h-4"
                />
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/company/the-clock-eventos/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label={t.aria.linkedin}
              >
                <Image
                  src="/icons/icon-linkedin-footer.svg"
                  alt="LinkedIn"
                  width={16}
                  height={16}
                  className="w-4 h-4"
                />
              </motion.a>

              <motion.a
                href="https://wa.me/5541996346230"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label={t.aria.whatsapp}
              >
                <Image
                  src="/icons/icon-whatsapp-footer.svg"
                  alt="WhatsApp"
                  width={16}
                  height={16}
                  className="w-4 h-4"
                />
              </motion.a>
            </div>
          </div>

          {/* Linha 2: Copyright + Legal */}
          <div className="footer-row">
            <p className="footer-copyright">{t.footer.copyright}</p>
            <nav className="footer-legal">
              {legalLinks.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="footer-link">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Mobile/Tablet Layout - vertical (< lg) */}
        <div className="footer-mobile">
          {/* Frame 60 - Logo + Nav + Social */}
          <div className="footer-mobile-top">
            {/* Logo */}
            <Image
              src="/images/logo-the-clock-black.svg"
              alt="The Clock"
              width={95}
              height={24}
              className="w-[95px] h-6"
            />

            {/* Nav Links - vertical */}
            <nav className="footer-mobile-nav">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="footer-link"
                >
                  {link.label}
                </button>
              ))}

              {/* Social Icons - dentro do nav no mobile */}
              <div className="footer-social">
                <motion.a
                  href="https://www.instagram.com/theclockturismoeeventos/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={t.aria.instagram}
                >
                  <Image
                    src="/icons/icon-instagram-footer.svg"
                    alt={t.aria.instagram}
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                </motion.a>

                <motion.a
                  href="https://www.linkedin.com/company/the-clock-eventos/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={t.aria.linkedin}
                >
                  <Image
                    src="/icons/icon-linkedin-footer.svg"
                    alt={t.aria.linkedin}
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                </motion.a>

                <motion.a
                  href="https://wa.me/5541996346230"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={t.aria.whatsapp}
                >
                  <Image
                    src="/icons/icon-whatsapp-footer.svg"
                    alt={t.aria.whatsapp}
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                </motion.a>
              </div>
            </nav>
          </div>

          {/* Frame 64 - Legal + Copyright */}
          <div className="footer-mobile-bottom">
            {legalLinks.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="footer-link">
                {link.label}
              </a>
            ))}
            <p className="footer-copyright">{t.footer.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
