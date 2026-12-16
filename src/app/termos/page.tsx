"use client";

import { LegalPageLayout } from "@/components/layout";
import { useI18n } from "@/contexts/I18nContext";

export default function TermosPage() {
  const { t } = useI18n();
  const terms = t.legal?.terms;

  return (
    <LegalPageLayout>
      <h1 className="text-3xl lg:text-4xl font-bold text-neutral-black mb-8">
        {terms?.title || "Termos de Uso"}
      </h1>

      <div className="space-y-8">
        {/* 1. Aceitação dos Termos */}
        <section className="border-b border-gray-200 pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {terms?.section1?.title || "1. Aceitação dos Termos"}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {terms?.section1?.content || "Ao acessar este site, o usuário concorda com os presentes Termos de Uso."}
          </p>
        </section>

        {/* 2. Uso do Site */}
        <section className="border-b border-gray-200 pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {terms?.section2?.title || "2. Uso do Site"}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {terms?.section2?.content || "O site tem finalidade exclusivamente informativa e de contato comercial. O usuário compromete-se a não utilizar o site para fins ilegais ou que violem a legislação vigente."}
          </p>
        </section>

        {/* 3. Formulário de Contato */}
        <section className="border-b border-gray-200 pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {terms?.section3?.title || "3. Formulário de Contato"}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {terms?.section3?.content || "As informações fornecidas no formulário devem ser verdadeiras e são de responsabilidade do usuário."}
          </p>
        </section>

        {/* 4. Botão de WhatsApp */}
        <section className="border-b border-gray-200 pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {terms?.section4?.title || "4. Botão de WhatsApp"}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {terms?.section4?.content || "Ao clicar no botão de WhatsApp, o usuário será redirecionado para uma plataforma externa, sujeita às políticas de privacidade do próprio WhatsApp."}
          </p>
        </section>

        {/* 5. Limitação de Responsabilidade */}
        <section className="border-b border-gray-200 pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {terms?.section5?.title || "5. Limitação de Responsabilidade"}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {terms?.section5?.content || "O site não se responsabiliza por eventuais falhas técnicas, indisponibilidade temporária ou conteúdos de terceiros."}
          </p>
        </section>

        {/* 6. Alterações dos Termos */}
        <section className="pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {terms?.section6?.title || "6. Alterações dos Termos"}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {terms?.section6?.content || "Os Termos de Uso podem ser alterados a qualquer momento, sem aviso prévio."}
          </p>
        </section>
      </div>
    </LegalPageLayout>
  );
}
