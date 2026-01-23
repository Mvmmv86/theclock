"use client";

import { Header, Footer } from "@/components/layout";
import {
  HeroSection,
  StatsSection,
  PurposeSection,
  ServicesSection,
  DMCSection,
  ContactSection,
} from "@/components/sections";
import { WhatsAppButton } from "@/components/ui";

export default function Home() {
  return (
    <>
      {/* Header fixo */}
      <Header />

      <main>
        {/* Hero - Vídeo fullscreen com typewriter */}
        <HeroSection />

        {/* Stats + About - Estatísticas com logo girando e Sobre Nós */}
        <StatsSection />

        {/* Purpose - Propósito/Diferenciais */}
        <PurposeSection />

        {/* Services - Cards com bouncing */}
        <ServicesSection />

        {/* DMC - Vídeo de fundo */}
        <DMCSection />

        {/* Contact - Formulário + logo girando */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* WhatsApp Button - Flutuante */}
      <WhatsAppButton />
    </>
  );
}
