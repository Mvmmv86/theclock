"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { useI18n } from "@/contexts/I18nContext";

interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
}

const serviceImages = [
  "/images/service-1-turismo.jpg",
  "/images/service-2-fabrica.jpg",
  "/images/service-3-incentivo.jpg",
  "/images/service-4-planejamento.jpg",
  "/images/service-5-staff.jpg",
  "/images/sevice-6-logistica.jpg",
  "/images/service-7-hotelaria.jpg",
  "/images/service-8-eventos.jpg",
  "/images/service-9-citytour.jpg",
];

/**
 * Services Section - Serviços
 *
 * Comentário Figma: "cards vem da direita pra esquerda em bouncing
 * depois ficam nos lugares corretos"
 *
 * Estrutura conforme Figma:
 * - Section: Container externo (largura total)
 * - Container: Centralizado
 * - Content: Frame 74 (header + cards)
 *
 * Cards conforme Figma:
 * - Desktop 1440px: 304x560px, padding 32px, gap 24px, radius 16px
 * - Desktop 1920px: 464x720px
 * - Desktop 2440px: 464x720px
 * - Background: Imagem + gradiente escuro (para legibilidade)
 */
export function ServicesSection() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const services: Service[] = t.services.items.map((item, index) => ({
    id: index + 1,
    title: item.title,
    description: item.description,
    image: serviceImages[index],
  }));

  // Card variants for bouncing animation from right to left
  // Conforme Figma: "cards vem da direita pra esquerda em bouncing"
  const cardVariants = {
    hidden: { opacity: 0, x: 300, scale: 0.8 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        delay: 0.3 + i * 0.2, // Delay inicial + cascata mais espaçada
        type: "spring" as const,
        stiffness: 60, // Mais suave = bounce mais visível
        damping: 10, // Mais bounce
        mass: 0.8,
      },
    }),
  };

  // Organizar cards em linhas de 3
  const rows = [
    services.slice(0, 3),  // Linha 1: cards 1-3
    services.slice(3, 6),  // Linha 2: cards 4-6
    services.slice(6, 9),  // Linha 3: cards 7-9
  ];

  return (
    <section
      ref={sectionRef}
      id="services"
      className="services-section relative overflow-x-hidden"
    >
      {/* Container centralizado - nível 2 */}
      <div className="services-container px-6 lg:px-0">
        {/* Content - Frame 74 - nível 3 */}
        <div className="services-content">
          {/* Header - Frame 31 */}
          <div className="services-header">
            {/* Frame 29 - Título (tag + heading) */}
            <div className="services-header-title">
              {/* Tag */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-2"
              >
                <Image
                  src="/icons/logo-icon.svg"
                  alt="The Clock"
                  width={16}
                  height={16}
                  className="w-4 h-4"
                />
                <span className="text-[12px] leading-[14.6px] uppercase tracking-[0.3em] text-primary-purple font-semibold">
                  {t.services.tag}
                </span>
              </motion.div>

              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-[28px] leading-[37px] font-semibold text-neutral-black"
              >
                {t.services.title}
              </motion.h2>
            </div>

            {/* Frame 30 - Descrição */}
            <div className="services-header-description">
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-[16px] leading-[24px] font-normal text-[#474747]"
              >
                {t.services.description}
              </motion.p>
            </div>
          </div>

          {/* Cards Grid - Frame 32 */}
          <div className="services-grid">
            {rows.map((row, rowIndex) => (
              <div key={rowIndex} className="services-row">
                {row.map((service, cardIndex) => {
                  const globalIndex = rowIndex * 3 + cardIndex;
                  return (
                    <motion.div
                      key={service.id}
                      custom={globalIndex}
                      variants={cardVariants}
                      initial="hidden"
                      animate={isInView ? "visible" : "hidden"}
                      className="services-card group"
                    >
                      {/* Background Image */}
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 720px) 100vw, (max-width: 1024px) 50vw, (max-width: 1440px) 304px, 464px"
                      />

                      {/* Gradient Overlay - leve por padrão */}
                      <div
                        className="absolute inset-0 z-[1] transition-all duration-300 opacity-100 group-hover:opacity-0"
                        style={{
                          background: "linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.8) 100%)",
                        }}
                      />
                      {/* Gradient Overlay - escuro no hover (conforme Figma) */}
                      <div
                        className="absolute inset-0 z-[1] transition-all duration-300 opacity-0 group-hover:opacity-100"
                        style={{
                          background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.7) 50%, rgba(0,0,0,0.9) 100%)",
                        }}
                      />

                      {/* Content - Hover reveal animation */}
                      <div className="services-card-content">
                        {/* Title - sempre visível, sobe no hover */}
                        <h3 className="text-[16px] lg:text-[20px] font-semibold text-neutral-white leading-tight transition-transform duration-300 group-hover:-translate-y-2">
                          {service.title}
                        </h3>

                        {/* Description - aparece no hover */}
                        <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:max-h-[300px] group-hover:opacity-100 group-hover:mt-3">
                          {/* Cards com bullet points: indexes 2, 4, 5 (Viagem Incentivo, Staff, Logística) */}
                          {[2, 4, 5].includes(globalIndex) ? (
                            <ul className="text-[14px] lg:text-body text-neutral-gray-200 leading-relaxed space-y-1">
                              {service.description.split('\n').map((line, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="text-neutral-gray-200 mt-1">•</span>
                                  <span>{line.replace(/^[\s;]+|[;\s]+$/g, '')}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-[14px] lg:text-body text-neutral-gray-200 leading-relaxed whitespace-pre-line">
                              {service.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
