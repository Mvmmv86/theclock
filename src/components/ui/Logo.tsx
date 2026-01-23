"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
  width?: number;
  height?: number;
}

/**
 * Logo principal da The Clock
 * Usado no Header e Footer
 * Tamanho padrão: 95x24px conforme Figma
 */
export function Logo({
  variant = "light",
  className,
  width = 95,
  height = 24,
}: LogoProps) {
  return (
    <Link href="/" className={cn("block", className)}>
      <Image
        src="/images/logo-theclock.svg"
        alt="The Clock - Turismo e Eventos"
        width={width}
        height={height}
        priority
        className={cn(
          "object-contain",
          variant === "dark" && "brightness-0" // Inverte para preto se necessário
        )}
      />
    </Link>
  );
}
