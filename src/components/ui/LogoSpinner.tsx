"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoSpinnerProps {
  size?: number;
  className?: string;
}

/**
 * Logo circular girando - Exportada diretamente do Figma
 *
 * Estrutura conforme Figma:
 * - Círculo branco com sombra
 * - Texto "SOBRE NÓS" repetido ao redor em roxo
 * - Ícone do relógio no centro em roxo
 *
 * Dimensões Figma:
 * - Mobile/Tablet/Desktop até 1920px: 90px (usa spinning-logo-90.svg)
 * - Desktop 2440px+: 146px (usa spinning-logo-146.svg)
 *
 * A logo inteira gira com animação suave
 */
export function LogoSpinner({ size = 90, className }: LogoSpinnerProps) {
  // Seleciona o SVG correto baseado no tamanho
  const svgSrc = size >= 146
    ? "/images/spinning-logo-146.svg"
    : "/images/spinning-logo-90.svg";

  return (
    <motion.div
      className={cn("relative", className)}
      style={{ width: size, height: size }}
      animate={{ rotate: 360 }}
      transition={{
        duration: 15,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <Image
        src={svgSrc}
        alt="Sobre Nós - The Clock"
        fill
        className="object-contain"
        priority
      />
    </motion.div>
  );
}

/**
 * Versão simplificada - Apenas o ícone girando (sem texto)
 * Para usar em outros lugares se necessário
 */
export function LogoSpinnerSimple({
  size = 90,
  className,
}: LogoSpinnerProps) {
  return (
    <div
      className={cn("relative", className)}
      style={{ width: size, height: size }}
    >
      {/* Círculo branco de fundo */}
      <div
        className="absolute inset-0 rounded-full bg-neutral-white"
        style={{
          boxShadow: "0 2px 12px rgba(0, 0, 0, 0.25)",
        }}
      />

      {/* Ícone girando */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ rotate: 360 }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <Image
          src="/images/logo-icon-purple.svg"
          alt="The Clock"
          width={size * 0.6}
          height={size * 0.6}
          className="object-contain"
        />
      </motion.div>
    </div>
  );
}
