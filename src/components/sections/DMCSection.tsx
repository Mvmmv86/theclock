"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { useI18n } from "@/contexts/I18nContext";

/**
 * DMC Section - Destination Management Company
 *
 * Especificações:
 * - Tamanho: 1440x720px
 * - Background: Vídeo 02.mp4
 * - Texto "BRAZIL" em marca d'água (grande, atrás)
 * - Overlay gradiente
 */
export function DMCSection() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      ref={sectionRef}
      id="dmc"
      className={cn(
        "relative min-h-[600px] lg:min-h-[720px]",
        "overflow-hidden"
      )}
    >
      {/* Video Background */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ y }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-110"
        >
          <source src="/videos/video-02.mp4" type="video/mp4" />
        </video>

      </motion.div>

      {/* Content */}
      <div className="dmc-container">
        <div className="dmc-content">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2"
          >
            <Image
              src="/icons/logo-icon-white.svg"
              alt="The Clock"
              width={16}
              height={16}
              className="w-4 h-4"
            />
            <span className="text-[12px] leading-[14.6px] uppercase tracking-[0.3em] text-neutral-white font-medium">
              {t.dmc.tag}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="dmc-title"
          >
            {t.dmc.title}
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[16px] leading-[24px] font-normal text-neutral-white/80"
          >
            {t.dmc.description1}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-[16px] leading-[24px] font-normal text-neutral-white/80"
          >
            {t.dmc.description2}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
