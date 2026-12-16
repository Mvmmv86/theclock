"use client";

import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { useI18n } from "@/contexts/I18nContext";
import { LanguageSelector } from "@/components/ui";

interface LegalPageLayoutProps {
  children: ReactNode;
}

export function LegalPageLayout({ children }: LegalPageLayoutProps) {
  const { t } = useI18n();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="py-6 px-6 lg:px-12 flex items-center justify-between border-b border-gray-100">
        <Link href="/">
          <Image
            src="/images/logo-the-clock.svg"
            alt="The Clock"
            width={120}
            height={30}
            className="h-8 w-auto"
          />
        </Link>
        <LanguageSelector />
      </header>

      {/* Content with watermark */}
      <main className="relative max-w-4xl mx-auto px-6 py-12 lg:py-16">
        {/* Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <div className="relative w-[600px] h-[600px] opacity-[0.06]">
            <Image
              src="/images/logo-icon-complete.png"
              alt=""
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 px-6 text-center text-sm text-gray-500 border-t border-gray-100">
        <Link href="/" className="hover:text-primary-purple transition-colors">
          ← {t.legal?.backToHome || "Voltar ao site"}
        </Link>
      </footer>
    </div>
  );
}
