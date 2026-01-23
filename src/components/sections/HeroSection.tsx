"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { useTypewriter } from "@/hooks";
import { useI18n } from "@/contexts/I18nContext";

/**
 * Hero Section - Fullscreen com vídeo de fundo
 *
 * Comentários Figma:
 * - "Tela/vídeo meio que vai pra cima e diminui escala ao rolar pra baixo"
 * - "Esse texto vai aparecendo da esquerda pra direita em camera lenta letra por letra."
 *
 * Especificações:
 * - Tamanho: 100vw x 100vh (fullscreen)
 * - Vídeo: videos/Vídeo 01.mp4
 * - Overlay: gradiente linear (transparente → preto 84%)
 * - Parallax no scroll
 */
export function HeroSection() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax effect
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, -150]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.85]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  // Typewriter effect for headline
  const headline = t.hero.headline;
  const italicWord = t.hero.headlineItalicWord;
  const { displayText, isComplete } = useTypewriter({
    text: headline,
    speed: 60, // "câmera lenta"
    delay: 800,
  });

  // Find italic word position for styling
  const italicIndex = headline.indexOf(italicWord);
  const italicEndIndex = italicIndex + italicWord.length;

  // Render text with italic word
  const renderHeadline = (text: string) => {
    if (italicIndex === -1 || text.length <= italicIndex) {
      return text;
    }

    const beforeItalic = text.slice(0, italicIndex);
    const italicPart = text.slice(italicIndex, Math.min(text.length, italicEndIndex));
    const afterItalic = text.length > italicEndIndex ? text.slice(italicEndIndex) : "";

    return (
      <>
        {beforeItalic}
        <em className="font-semibold italic">{italicPart}</em>
        {afterItalic}
      </>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative w-full h-screen overflow-hidden"
    >
      {/* Video Background with Parallax */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ y, scale }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/video-01.mp4" type="video/mp4" />
          {/* Fallback para navegadores que não suportam vídeo */}
          Seu navegador não suporta vídeos HTML5.
        </video>

        {/* Gradient Overlay */}
        <div
          className={cn(
            "absolute inset-0",
            "bg-gradient-to-b from-transparent via-black/40 to-black/90"
          )}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 h-full flex flex-col justify-center items-center px-6 lg:px-8"
        style={{ opacity }}
      >
        <div className="max-w-[900px] text-center">
          {/* Headline with Typewriter Effect */}
          <h1
            className={cn(
              "text-display text-neutral-white",
              "font-normal",
              "drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]",
              "min-h-[1.2em]", // Prevent layout shift
              // Responsive sizes
              "text-[32px] sm:text-[40px] md:text-[54px] lg:text-[70px]",
              "leading-tight"
            )}
          >
            {renderHeadline(displayText)}
            {/* Cursor */}
            {!isComplete && (
              <motion.span
                className="inline-block w-[3px] h-[1em] bg-neutral-white ml-1 align-middle"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
              />
            )}
          </h1>

          {/* Subtitle - appears after headline completes */}
          <motion.p
            className={cn(
              "text-body text-neutral-white/80 mt-6",
              "max-w-[600px] mx-auto",
              "text-[14px] sm:text-[16px]"
            )}
            initial={{ opacity: 0, y: 20 }}
            animate={isComplete ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {t.hero.subtitle}
          </motion.p>
        </div>

        {/* Scroll Indicator - Clicável */}
        <motion.button
          className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
          initial={{ opacity: 0 }}
          animate={isComplete ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          onClick={() => {
            const aboutSection = document.querySelector("#about");
            if (aboutSection) {
              aboutSection.scrollIntoView({ behavior: "smooth" });
            }
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label={t.hero.scrollLabel}
        >
          <motion.div
            className="w-6 h-10 rounded-full border-2 border-neutral-white/50 flex justify-center hover:border-neutral-white transition-colors"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <motion.div
              className="w-1.5 h-3 bg-neutral-white/70 rounded-full mt-2"
              animate={{ opacity: [0.5, 1, 0.5], y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>
        </motion.button>
      </motion.div>
    </section>
  );
}
