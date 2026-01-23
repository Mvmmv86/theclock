"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { useCountUp } from "@/hooks";
import { LogoSpinner, Button } from "@/components/ui";
import { useI18n } from "@/contexts/I18nContext";

interface Stat {
  value: number;
  suffix: string;
  description: string;
}

/**
 * Stats Section - Estatísticas + Sobre Nós combinados
 *
 * Containers conforme Figma:
 * - Mobile 375px: Layout vertical
 * - Tablet 720px: Container 560px, layout vertical
 * - Desktop 1440px: Container 960px, layout 3 colunas
 * - Desktop 1920px: Container 1440px, layout 3 colunas
 * - Desktop 2440px: Container 1440px, layout 3 colunas, card 550x960
 */
export function StatsSection() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const [logoSize, setLogoSize] = useState(90);
  const [isDesktop, setIsDesktop] = useState(false);

  const stats: Stat[] = [
    { value: 15, suffix: "+", description: t.stats.stats.years },
    { value: 100, suffix: "%", description: t.stats.stats.solutions },
    { value: 360, suffix: "°", description: t.stats.stats.management },
  ];

  // Ajustar tamanho do logo e posição baseado no breakpoint
  // Dimensões conforme Figma:
  // - Mobile/Tablet/Desktop até 1920px: 90px
  // - Desktop 2440px+: 146px
  useEffect(() => {
    const updateLogoSettings = () => {
      const width = window.innerWidth;
      // Desktop: layout 3 colunas (1024px+) - logo no canto superior esquerdo
      setIsDesktop(width >= 1024);
      // Logo maior apenas em 2440px+
      setLogoSize(width >= 2440 ? 146 : 90);
    };

    updateLogoSettings();
    window.addEventListener("resize", updateLogoSettings);
    return () => window.removeEventListener("resize", updateLogoSettings);
  }, []);

  const handleCTAClick = () => {
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className={cn(
        "relative py-20 lg:py-32",
        "bg-neutral-gray-100"
      )}
    >
      {/* Container responsivo conforme Figma - usa classe stats-container */}
      <div className="stats-container mx-auto px-6 lg:px-8">
        {/* Layout: vertical em mobile/tablet, 3 colunas em desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-6 items-center">
          {/* Coluna Esquerda: Estatísticas */}
          <motion.div
            className="flex flex-col items-center lg:items-end gap-8 order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {stats.map((stat, index) => (
              <StatItem
                key={index}
                stat={stat}
                index={index}
                isInView={isInView}
              />
            ))}
          </motion.div>

          {/* Coluna Central: Card com Imagem + Logo */}
          <motion.div
            className="relative order-1 lg:order-2"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Wrapper para posicionar logo + card juntos */}
            <div className="stats-card-wrapper relative mt-12 lg:mt-16">
              {/*
                Logo girando - Conforme Figma:
                - Desktop (1024px+): centro alinhado ao canto superior esquerdo da imagem
                - Mobile/Tablet: centralizada acima do card
              */}
              <motion.div
                className="absolute z-20"
                style={{
                  // Desktop: centro do logo alinhado ao canto superior esquerdo da imagem
                  // Mobile/Tablet: centralizada acima do card
                  top: `-${logoSize / 2}px`,
                  left: isDesktop ? `-${logoSize / 2}px` : '50%',
                  transform: isDesktop ? 'none' : 'translateX(-50%)',
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <LogoSpinner size={logoSize} />
              </motion.div>

              {/* Card da imagem - Dimensões via CSS customizado em globals.css */}
              <div className="stats-card relative mx-auto rounded-2xl overflow-hidden">
                <div className="stats-card-inner relative">
                  <Image
                    src="/images/stats-meeting.png"
                    alt="Reunião de equipe The Clock"
                    fill
                    className="object-cover"
                    sizes="(max-width: 720px) 320px, (max-width: 1024px) 400px, (max-width: 1440px) 280px, (max-width: 1920px) 304px, (max-width: 2440px) 304px, 550px"
                    priority
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Coluna Direita: Conteúdo Sobre Nós */}
          <motion.div
            className="flex flex-col items-center lg:items-start order-3"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {/* Tag */}
            <motion.div
              className="flex items-center gap-2 mb-4"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
            >
              <Image
                src="/icons/logo-icon.svg"
                alt="The Clock"
                width={16}
                height={16}
                className="w-4 h-4"
              />
              <span className="text-[12px] leading-[15px] uppercase tracking-[0.3em] text-primary-purple font-medium">
                {t.stats.tag}
              </span>
            </motion.div>

            {/* Título */}
            <motion.h2
              className={cn(
                "text-h2 lg:text-[28px] font-semibold",
                "text-neutral-gray-900 mb-4",
                "text-center lg:text-left"
              )}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
            >
              {t.stats.title}
            </motion.h2>

            {/* Descrição */}
            <motion.p
              className={cn(
                "text-body text-neutral-gray-600 mb-4",
                "text-center lg:text-left"
              )}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9 }}
            >
              {t.stats.description1}
            </motion.p>

            <motion.p
              className={cn(
                "text-body-sm text-neutral-gray-500 mb-6",
                "text-center lg:text-left"
              )}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.0 }}
            >
              {t.stats.description2}
            </motion.p>

            {/* Botão CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.1 }}
            >
              <Button
                variant="secondary"
                onClick={handleCTAClick}
              >
                {t.stats.cta}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * Componente individual de estatística com contagem animada
 */
function StatItem({
  stat,
  index,
  isInView,
}: {
  stat: Stat;
  index: number;
  isInView: boolean;
}) {
  const count = useCountUp({
    end: stat.value,
    duration: 2000,
    delay: 300 + index * 200, // stagger delay
    enabled: isInView,
  });

  return (
    <motion.div
      className="text-center lg:text-right"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.3 + index * 0.15 }}
    >
      {/* Número com contagem */}
      <div className="text-h1 lg:text-[54px] font-semibold text-neutral-gray-900">
        {count}
        <span>{stat.suffix}</span>
      </div>
      {/* Descrição */}
      <div className="text-body-sm text-neutral-gray-500">
        {stat.description}
      </div>
    </motion.div>
  );
}
