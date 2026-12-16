"use client";

import { LegalPageLayout } from "@/components/layout";
import { useI18n } from "@/contexts/I18nContext";

export default function CookiesPage() {
  const { t } = useI18n();
  const cookies = t.legal?.cookies;

  return (
    <LegalPageLayout>
      <h1 className="text-3xl lg:text-4xl font-bold text-neutral-black mb-8">
        {cookies?.title || "Política de Cookies"}
      </h1>

      <div className="space-y-8">
        {/* 1. O que são Cookies */}
        <section className="border-b border-gray-200 pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {cookies?.section1?.title || "1. O que são Cookies"}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {cookies?.section1?.content || "Cookies são pequenos arquivos armazenados no navegador do usuário para melhorar a experiência de navegação."}
          </p>
        </section>

        {/* 2. Uso de Cookies */}
        <section className="border-b border-gray-200 pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {cookies?.section2?.title || "2. Uso de Cookies"}
          </h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            {cookies?.section2?.content || "Este site pode utilizar cookies para:"}
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
            <li>{cookies?.section2?.item1 || "Funcionamento básico do site"}</li>
            <li>{cookies?.section2?.item2 || "Análise simples de acesso e desempenho"}</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mt-3">
            {cookies?.section2?.content2 || "Não utilizamos cookies para coletar informações sensíveis."}
          </p>
        </section>

        {/* 3. Gerenciamento de Cookies */}
        <section className="border-b border-gray-200 pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {cookies?.section3?.title || "3. Gerenciamento de Cookies"}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {cookies?.section3?.content || "O usuário pode, a qualquer momento, desativar os cookies nas configurações do seu navegador."}
          </p>
        </section>

        {/* 4. Alterações */}
        <section className="pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {cookies?.section4?.title || "4. Alterações"}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {cookies?.section4?.content || "Esta Política de Cookies pode ser atualizada sem aviso prévio."}
          </p>
        </section>
      </div>
    </LegalPageLayout>
  );
}
