"use client";

import { LegalPageLayout } from "@/components/layout";
import { useI18n } from "@/contexts/I18nContext";

export default function PrivacidadePage() {
  const { t } = useI18n();
  const privacy = t.legal?.privacy;

  return (
    <LegalPageLayout>
      <h1 className="text-3xl lg:text-4xl font-bold text-neutral-black mb-8">
        {privacy?.title || "Política de Privacidade"}
      </h1>

      <div className="space-y-8">
        {/* 1. Informações Gerais */}
        <section className="border-b border-gray-200 pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {privacy?.section1?.title || "1. Informações Gerais"}
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            {privacy?.section1?.content || "Esta Política de Privacidade descreve como os dados pessoais dos usuários são coletados, usados e protegidos ao acessar o site www.theclock.com.br, de responsabilidade de THE CLOCK EVENTOS E TURISMO LTDA, CNPJ 28.982.236/0001-90."}
          </p>
          <p className="text-gray-700 leading-relaxed">
            {privacy?.section1?.content2 || "Ao utilizar este site, o usuário concorda com esta Política."}
          </p>
        </section>

        {/* 2. Coleta de Dados */}
        <section className="border-b border-gray-200 pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {privacy?.section2?.title || "2. Coleta de Dados"}
          </h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            {privacy?.section2?.content || "Coletamos apenas os dados fornecidos voluntariamente pelo usuário por meio do formulário de contato, tais como:"}
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
            <li>{privacy?.section2?.item1 || "Nome"}</li>
            <li>{privacy?.section2?.item2 || "E-mail"}</li>
            <li>{privacy?.section2?.item3 || "Telefone"}</li>
            <li>{privacy?.section2?.item4 || "Mensagem"}</li>
          </ul>
        </section>

        {/* 3. Finalidade do Uso dos Dados */}
        <section className="border-b border-gray-200 pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {privacy?.section3?.title || "3. Finalidade do Uso dos Dados"}
          </h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            {privacy?.section3?.content || "Os dados coletados são utilizados exclusivamente para:"}
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
            <li>{privacy?.section3?.item1 || "Responder solicitações enviadas pelo formulário"}</li>
            <li>{privacy?.section3?.item2 || "Entrar em contato com o usuário por e-mail ou WhatsApp"}</li>
          </ul>
        </section>

        {/* 4. Compartilhamento de Dados */}
        <section className="border-b border-gray-200 pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {privacy?.section4?.title || "4. Compartilhamento de Dados"}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {privacy?.section4?.content || "Os dados pessoais não são vendidos ou compartilhados com terceiros, exceto quando necessário para cumprimento de obrigações legais."}
          </p>
        </section>

        {/* 5. Armazenamento e Segurança */}
        <section className="border-b border-gray-200 pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {privacy?.section5?.title || "5. Armazenamento e Segurança"}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {privacy?.section5?.content || "Os dados são armazenados de forma segura e apenas pelo tempo necessário para atender às finalidades descritas nesta Política."}
          </p>
        </section>

        {/* 6. Direitos do Usuário */}
        <section className="border-b border-gray-200 pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {privacy?.section6?.title || "6. Direitos do Usuário"}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {privacy?.section6?.content || "O usuário pode solicitar acesso, correção ou exclusão de seus dados pessoais a qualquer momento, entrando em contato pelo e-mail orcamentos@theclockeventos.com.br."}
          </p>
        </section>

        {/* 7. Alterações */}
        <section className="border-b border-gray-200 pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {privacy?.section7?.title || "7. Alterações"}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {privacy?.section7?.content || "Esta Política pode ser atualizada a qualquer momento, sendo recomendada a revisão periódica."}
          </p>
        </section>

        {/* 8. Contato */}
        <section className="pb-6">
          <h2 className="text-xl font-semibold text-neutral-black mb-3">
            {privacy?.section8?.title || "8. Contato"}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            <a
              href="mailto:contato@theclock.com.br"
              className="text-primary-purple hover:underline"
            >
              contato@theclock.com.br
            </a>
            <br />
            <a
              href="mailto:orcamentos@theclockeventos.com.br"
              className="text-primary-purple hover:underline"
            >
              orcamentos@theclockeventos.com.br
            </a>
          </p>
        </section>
      </div>
    </LegalPageLayout>
  );
}
