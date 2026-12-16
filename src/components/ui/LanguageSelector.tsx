"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useI18n } from "@/contexts/I18nContext";

type Language = "pt-BR" | "en-US" | "es-ES";

interface LanguageSelectorProps {
  className?: string;
}

// Bandeira Brasil
const BrazilFlag = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="12" fill="#009B3A" />
    <path d="M12 4L21 12L12 20L3 12L12 4Z" fill="#FEDF00" />
    <circle cx="12" cy="12" r="5" fill="#002776" />
    <path
      d="M8 12.5C9.5 11 14.5 11 16 12.5"
      stroke="white"
      strokeWidth="0.8"
      fill="none"
    />
  </svg>
);

// Bandeira EUA
const USAFlag = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="12" fill="#B22234" />
    <path d="M0 5h24M0 8h24M0 11h24M0 14h24M0 17h24M0 20h24" stroke="white" strokeWidth="1.8" />
    <rect x="0" y="0" width="12" height="12" fill="#3C3B6E" />
    <g fill="white">
      <circle cx="2" cy="2" r="0.6" />
      <circle cx="4.5" cy="2" r="0.6" />
      <circle cx="7" cy="2" r="0.6" />
      <circle cx="9.5" cy="2" r="0.6" />
      <circle cx="3.25" cy="3.5" r="0.6" />
      <circle cx="5.75" cy="3.5" r="0.6" />
      <circle cx="8.25" cy="3.5" r="0.6" />
      <circle cx="2" cy="5" r="0.6" />
      <circle cx="4.5" cy="5" r="0.6" />
      <circle cx="7" cy="5" r="0.6" />
      <circle cx="9.5" cy="5" r="0.6" />
      <circle cx="3.25" cy="6.5" r="0.6" />
      <circle cx="5.75" cy="6.5" r="0.6" />
      <circle cx="8.25" cy="6.5" r="0.6" />
      <circle cx="2" cy="8" r="0.6" />
      <circle cx="4.5" cy="8" r="0.6" />
      <circle cx="7" cy="8" r="0.6" />
      <circle cx="9.5" cy="8" r="0.6" />
      <circle cx="3.25" cy="9.5" r="0.6" />
      <circle cx="5.75" cy="9.5" r="0.6" />
      <circle cx="8.25" cy="9.5" r="0.6" />
    </g>
  </svg>
);

// Bandeira Espanha
const SpainFlag = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="12" fill="#AA151B" />
    <rect x="0" y="7" width="24" height="10" fill="#F1BF00" />
    <rect x="0" y="0" width="24" height="7" fill="#AA151B" />
    <rect x="0" y="17" width="24" height="7" fill="#AA151B" />
  </svg>
);

// Seta dropdown
const ChevronDown = ({ isOpen }: { isOpen: boolean }) => (
  <svg
    width="10"
    height="10"
    viewBox="0 0 10 10"
    fill="none"
    className={cn("transition-transform duration-200", isOpen && "rotate-180")}
  >
    <path d="M2 3.5L5 6.5L8 3.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const languageOptions: { code: Language; Flag: React.FC; label: string }[] = [
  { code: "pt-BR", Flag: BrazilFlag, label: "Português" },
  { code: "en-US", Flag: USAFlag, label: "English" },
  { code: "es-ES", Flag: SpainFlag, label: "Español" },
];

/**
 * Seletor de idioma estilo dropdown
 * - Mostra apenas a bandeira do idioma ativo + seta
 * - Ao clicar, abre dropdown com as outras bandeiras
 * - Ao selecionar, fecha e troca idioma
 */
export function LanguageSelector({
  className,
}: LanguageSelectorProps) {
  const { language, setLanguage } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fecha dropdown ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (lang: Language) => {
    setLanguage(lang);
    setIsOpen(false);
  };

  const activeOption = languageOptions.find(l => l.code === language)!;
  const otherOptions = languageOptions.filter(l => l.code !== language);
  const ActiveFlag = activeOption.Flag;

  return (
    <div ref={dropdownRef} className={cn("relative", className)}>
      {/* Botão principal - bandeira ativa + seta */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-1.5",
          "bg-neutral-gray-200/30 backdrop-blur-sm",
          "rounded-full py-1 pl-1.5 pr-2",
          "cursor-pointer",
          "transition-all duration-200",
          "hover:bg-neutral-gray-200/50"
        )}
        whileTap={{ scale: 0.95 }}
      >
        <ActiveFlag />
        <ChevronDown isOpen={isOpen} />
      </motion.button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={cn(
              "absolute top-full right-0 mt-1",
              "bg-neutral-gray-900/80 backdrop-blur-md",
              "rounded-xl overflow-hidden",
              "shadow-lg",
              "min-w-[44px]"
            )}
          >
            {otherOptions.map((option) => {
              const Flag = option.Flag;
              return (
                <motion.button
                  key={option.code}
                  onClick={() => handleSelect(option.code)}
                  className={cn(
                    "flex items-center justify-center w-full",
                    "p-2",
                    "cursor-pointer",
                    "transition-all duration-200",
                    "hover:bg-neutral-white/10"
                  )}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={option.label}
                >
                  <Flag />
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
