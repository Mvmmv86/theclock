"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useI18n } from "@/contexts/I18nContext";

type Language = "pt-BR" | "en-US";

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

/**
 * Seletor de idioma estilo toggle pill com duas bandeiras
 * Conforme Figma: duas bandeiras lado a lado em pill
 * Clicável com feedback visual
 */
export function LanguageSelector({
  className,
}: LanguageSelectorProps) {
  const { language, setLanguage, t } = useI18n();

  const handleSelect = (lang: Language) => {
    setLanguage(lang);
  };

  return (
    <div
      className={cn(
        "relative flex items-center",
        "bg-neutral-gray-200/30 backdrop-blur-sm",
        "rounded-full p-1",
        "gap-1",
        className
      )}
    >
      {/* Indicador de seleção animado */}
      <motion.div
        className="absolute top-1 bottom-1 w-[26px] bg-neutral-white/20 rounded-full"
        initial={false}
        animate={{
          x: language === "pt-BR" ? 0 : 28,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />

      {/* Botão Brasil */}
      <motion.button
        onClick={() => handleSelect("pt-BR")}
        className={cn(
          "relative z-10 p-1 rounded-full",
          "transition-all duration-200",
          "cursor-pointer",
          language === "pt-BR" ? "opacity-100" : "opacity-60 hover:opacity-80"
        )}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label={t.aria.portuguese}
      >
        <BrazilFlag />
      </motion.button>

      {/* Botão EUA */}
      <motion.button
        onClick={() => handleSelect("en-US")}
        className={cn(
          "relative z-10 p-1 rounded-full",
          "transition-all duration-200",
          "cursor-pointer",
          language === "en-US" ? "opacity-100" : "opacity-60 hover:opacity-80"
        )}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label={t.aria.english}
      >
        <USAFlag />
      </motion.button>
    </div>
  );
}
