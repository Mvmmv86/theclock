"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoAnimatedProps {
  className?: string;
}

/**
 * Logo "THE clock" com o "O" (ícone do relógio) girando
 * Baseado no SVG original do Figma (790x200 viewBox, escala 2x = 395x100)
 *
 * Estrutura igual ao Figma:
 * - "THE" pequeno à esquerda, alinhado ao topo
 * - "cl" + ícone girando + "ck" formando "clock"
 */
export function LogoAnimated({ className }: LogoAnimatedProps) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {/* THE - texto pequeno, centralizado verticalmente */}
      <span className="text-[12px] lg:text-[14px] xl:text-[16px] font-semibold tracking-[0.2em] text-neutral-black">
        THE
      </span>

      {/* cl + O (girando) + ck */}
      <div className="flex items-center">
        {/* cl */}
        <span className="text-[48px] lg:text-[64px] xl:text-[80px] font-semibold text-neutral-black leading-none">
          cl
        </span>

        {/* O - ícone girando */}
        <motion.div
          className="relative w-[38px] h-[38px] lg:w-[50px] lg:h-[50px] xl:w-[62px] xl:h-[62px] flex-shrink-0"
          animate={{ rotate: 360 }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Image
            src="/icons/logo-icon.svg"
            alt="The Clock"
            fill
            className="object-contain"
          />
        </motion.div>

        {/* ck */}
        <span className="text-[48px] lg:text-[64px] xl:text-[80px] font-semibold text-neutral-black leading-none">
          ck
        </span>
      </div>
    </div>
  );
}
