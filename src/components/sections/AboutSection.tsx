"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";

/**
 * About Section - Sobre Nós
 *
 * Comentário Figma: Botão "Fale com a gente" vai para seção contato
 *
 * Especificações:
 * - Tag: "S O B R E   N Ó S" (espaçado, 12px, caps)
 * - Título: "A The Clock é a sincronia perfeita para sua viagem ou evento."
 * - Texto descritivo
 * - Botão CTA: "Fale com a gente" → scroll to #contact
 */
export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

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
        "bg-neutral-gray-50"
      )}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-8">
        <div className="max-w-[800px]">
          {/* Tag with Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-6"
          >
            <Image
              src="/icons/logo-icon.svg"
              alt="The Clock"
              width={16}
              height={16}
              className="w-4 h-4"
            />
            <span
              className={cn(
                "text-[12px] leading-[15px] uppercase tracking-[0.3em]",
                "text-primary-purple font-medium"
              )}
            >
              S O B R E &nbsp; N Ó S
            </span>
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={cn(
              "text-h2 lg:text-h1 font-semibold",
              "text-neutral-gray-900 mb-6"
            )}
          >
            A The Clock é a sincronia perfeita para sua viagem ou evento.
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={cn(
              "text-body text-neutral-gray-700",
              "mb-8 lg:mb-10"
            )}
          >
            Somos uma empresa especializada em turismo e eventos corporativos,
            oferecendo soluções completas e personalizadas para tornar cada
            experiência única e memorável. Com mais de 15 anos de atuação no
            mercado, combinamos expertise, criatividade e atenção aos detalhes
            para superar expectativas.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button
              variant="secondary"
              size="lg"
              onClick={handleCTAClick}
            >
              Fale com a gente
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
