import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combina classes do Tailwind de forma inteligente
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Scroll suave para uma seção
 */
export function scrollToSection(sectionId: string) {
  const element = document.querySelector(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
}

/**
 * Formata número de telefone para link WhatsApp
 */
export function formatWhatsAppLink(phone: string, message?: string) {
  const cleanPhone = phone.replace(/\D/g, "");
  const baseUrl = `https://wa.me/55${cleanPhone}`;
  return message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl;
}
