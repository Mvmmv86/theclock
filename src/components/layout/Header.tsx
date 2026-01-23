"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Logo, LanguageSelector } from "@/components/ui";
import { useI18n } from "@/contexts/I18nContext";

/**
 * Header fixo com glassmorphism
 * - Altura: 64px
 * - Position: fixed, top: 0
 * - Background: glassmorphism (backdrop-blur)
 * - Desktop: menu horizontal
 * - Mobile: menu hamburguer
 */
export function Header() {
  const { t } = useI18n();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { label: t.header.nav.home, href: "#home" },
    { label: t.header.nav.about, href: "#about" },
    { label: t.header.nav.services, href: "#services" },
    { label: t.header.nav.dmc, href: "#dmc" },
    { label: t.header.nav.contact, href: "#contact" },
  ];

  // Detecta scroll para adicionar background mais sólido
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fecha menu ao clicar em um link
  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);

    // Scroll suave para a seção
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50",
          "h-16",
          "transition-all duration-300",
          // Glassmorphism effect - mais transparente como no Figma
          isScrolled
            ? "bg-black/40 backdrop-blur-md shadow-lg"
            : "bg-black/20 backdrop-blur-sm"
        )}
      >
        <div className="max-w-[1440px] mx-auto h-full px-6 lg:px-8">
          <div className="flex items-center justify-between h-full">
            {/* Logo */}
            <Logo />

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <motion.button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={cn(
                    "text-body text-neutral-white font-medium",
                    "transition-all duration-300",
                    "relative py-2 px-1",
                    "cursor-pointer",
                    "hover:text-neutral-black"
                  )}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.label}
                  {/* Underline hover effect */}
                  <motion.span
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-neutral-black origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </motion.button>
              ))}
            </nav>

            {/* Right side: Language Selector + Mobile Menu Button */}
            <div className="flex items-center gap-4">
              <LanguageSelector />

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-neutral-white"
                aria-label={isMenuOpen ? t.header.menu.close : t.header.menu.open}
              >
                <motion.div
                  className="w-6 h-5 flex flex-col justify-between"
                  animate={isMenuOpen ? "open" : "closed"}
                >
                  <motion.span
                    className="w-full h-0.5 bg-neutral-white block origin-left"
                    variants={{
                      closed: { rotate: 0, y: 0 },
                      open: { rotate: 45, y: -2 },
                    }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.span
                    className="w-full h-0.5 bg-neutral-white block"
                    variants={{
                      closed: { opacity: 1 },
                      open: { opacity: 0 },
                    }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.span
                    className="w-full h-0.5 bg-neutral-white block origin-left"
                    variants={{
                      closed: { rotate: 0, y: 0 },
                      open: { rotate: -45, y: 2 },
                    }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Mobile Menu Panel */}
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className={cn(
                "fixed top-16 right-0 bottom-0 w-[280px] max-w-[80vw]",
                "bg-neutral-dark z-50 lg:hidden",
                "flex flex-col py-8 px-6",
                "shadow-2xl"
              )}
            >
              {navItems.map((item, index) => (
                <motion.button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={cn(
                    "text-left text-h3 text-neutral-white/80",
                    "hover:text-neutral-white hover:pl-2",
                    "transition-all duration-300",
                    "py-4 border-b border-neutral-gray-700"
                  )}
                >
                  {item.label}
                </motion.button>
              ))}

              {/* Social links or extra content in mobile menu */}
              <div className="mt-auto pt-8">
                <p className="text-caption text-neutral-gray-500">
                  © 2025 The Clock
                </p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
