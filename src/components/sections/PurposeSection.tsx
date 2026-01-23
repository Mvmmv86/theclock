"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { useI18n } from "@/contexts/I18nContext";

/**
 * Purpose Section - Propósito/Diferenciais
 *
 * Comentário Figma: "Esses dois textos entram de cima pra baixo suave"
 *
 * Containers conforme Figma:
 * - Mobile 375px: Container 390x1270px
 * - Tablet 720px: Container 560x974px
 * - Desktop 1440px: Container 960x281px
 * - Desktop 1920px: Container 1440x286px
 * - Desktop 2440px: Container 1440x310px
 *
 * Estrutura do Figma:
 * - Frame 7: Tag + Título + Descrição (vertical, gap 24px)
 * - Frame 16: Cards (horizontal, gap 16px)
 *
 * Cards conforme Figma:
 * - Tamanho: 179x144px
 * - Corner radius: 8px
 * - Padding: 16px
 * - Background: rgba(198,198,198,0.1) + gradiente linear 4% preto
 * - Layout: Vertical (ícone 32x32 + texto 16px medium centralizado)
 * - Gap interno: 8px
 */
export function PurposeSection() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  const differentials = t.purpose.differentials.map((text, index) => ({
    icon: `/images/purpose-icon-${index + 1}.svg`,
    text,
  }));

  return (
    <section
      ref={sectionRef}
      className={cn(
        "purpose-section relative",
        "bg-neutral-white"
      )}
    >
      {/* Container centralizado - nível 2 */}
      <div className="purpose-container px-6 lg:px-0">
        {/* Frame 6 - conteúdo real (título + cards) - nível 3 */}
        <div className="purpose-content flex flex-col">
          {/* Top: Tag + Title + Description - conforme Frame 7 do Figma */}
          <motion.div
            className="flex flex-col gap-6 text-center"
            initial={{ opacity: 0, y: -50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Tag "SOBRE NÓS" - 12px, weight 600, espaçado */}
            <div className="flex items-center justify-center gap-2">
              <Image
                src="/icons/logo-icon.svg"
                alt="The Clock"
                width={16}
                height={16}
                className="w-4 h-4"
              />
              <span className="text-[12px] leading-[15px] uppercase tracking-[0.3em] text-primary-purple font-semibold">
                {t.purpose.tag}
              </span>
            </div>

            {/* Title - 28px, weight 600 */}
            <h2 className="text-[24px] lg:text-[28px] font-semibold leading-tight text-neutral-gray-900">
              {t.purpose.title}
            </h2>

            {/* Description - 16px, weight 400 */}
            <p className="text-body text-neutral-gray-500 max-w-[800px] mx-auto">
              {t.purpose.description}
            </p>
          </motion.div>

          {/* Bottom: Cards - conforme Frame 16 do Figma */}
          {/* Desktop: 5 cards em linha, gap responsivo via CSS */}
          {/* Mobile/Tablet: grid 2 colunas */}
          <div className="purpose-cards flex flex-wrap justify-center lg:flex-nowrap lg:justify-between">
            {differentials.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.3 + index * 0.1,
                  ease: "easeOut",
                }}
                className={cn(
                  "purpose-card flex flex-col items-center justify-center gap-2",
                  "p-4 rounded-lg",
                  "text-center",
                  "hover:shadow-md",
                  "transition-all duration-300"
                )}
                style={{
                  background: "linear-gradient(180deg, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0) 100%), rgba(198, 198, 198, 0.1)",
                  borderRadius: "8px",
                }}
              >
                {/* Icon - 32x32px conforme Figma */}
                <div className="w-8 h-8 flex items-center justify-center">
                  <Image
                    src={item.icon}
                    alt=""
                    width={32}
                    height={32}
                    className="object-contain"
                  />
                </div>

                {/* Text - 16px, weight 500, center aligned */}
                <span className="text-body text-neutral-black font-medium leading-normal">
                  {item.text}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
