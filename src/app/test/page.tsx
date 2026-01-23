"use client";

import { useState } from "react";
import {
  Button,
  Input,
  Textarea,
  Checkbox,
  WhatsAppButton,
  LanguageSelector,
  Logo,
  LogoSpinner,
  LogoSpinnerSimple,
} from "@/components/ui";
import { Header, Footer } from "@/components/layout";

export default function TestPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    acceptTerms: false,
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-neutral-gray-50">
        <div className="pt-24 pb-32 px-8 max-w-4xl mx-auto">
          <h1 className="text-h1 text-neutral-gray-900 mb-4">
            Teste de Componentes
          </h1>
          <p className="text-body text-neutral-gray-500 mb-12">
            Validacao visual de todos os componentes UI criados
          </p>

          {/* Logo Components */}
          <section className="mb-16" id="logos">
            <h2 className="text-h2 text-neutral-gray-900 mb-6 pb-2 border-b border-neutral-gray-200">
              Logo Components
            </h2>

            <div className="space-y-8">
              <div>
                <h3 className="text-body font-semibold text-neutral-gray-700 mb-4">
                  Logo Principal (Header)
                </h3>
                <div className="flex items-center gap-8">
                  <div className="bg-neutral-dark p-4 rounded-lg">
                    <Logo />
                  </div>
                  <div className="bg-neutral-white p-4 rounded-lg border border-neutral-gray-200">
                    <Logo variant="dark" />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-body font-semibold text-neutral-gray-700 mb-4">
                  Logo Girando (146x146px)
                </h3>
                <div className="flex items-center gap-8">
                  <div className="bg-neutral-gray-100 p-8 rounded-lg">
                    <LogoSpinner size={146} />
                  </div>
                  <div className="bg-neutral-dark p-8 rounded-lg">
                    <LogoSpinner size={146} />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-body font-semibold text-neutral-gray-700 mb-4">
                  Logo Spinner Simples (90x90px)
                </h3>
                <div className="flex items-center gap-8">
                  <div className="bg-neutral-gray-100 p-6 rounded-lg">
                    <LogoSpinnerSimple size={90} />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Buttons */}
          <section className="mb-16">
            <h2 className="text-h2 text-neutral-gray-900 mb-6 pb-2 border-b border-neutral-gray-200">
              Button Component
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-body font-semibold text-neutral-gray-700 mb-4">
                  Variantes
                </h3>
                <div className="flex flex-wrap gap-4">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                </div>
              </div>

              <div>
                <h3 className="text-body font-semibold text-neutral-gray-700 mb-4">
                  Tamanhos
                </h3>
                <div className="flex flex-wrap items-center gap-4">
                  <Button size="sm">Small</Button>
                  <Button size="default">Default</Button>
                  <Button size="lg">Large</Button>
                </div>
              </div>

              <div>
                <h3 className="text-body font-semibold text-neutral-gray-700 mb-4">
                  Estados
                </h3>
                <div className="flex flex-wrap gap-4">
                  <Button>Normal</Button>
                  <Button disabled>Disabled</Button>
                  <Button isLoading={isLoading} onClick={handleSubmit}>
                    {isLoading ? "Carregando..." : "Clique para Loading"}
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Inputs */}
          <section className="mb-16">
            <h2 className="text-h2 text-neutral-gray-900 mb-6 pb-2 border-b border-neutral-gray-200">
              Input Component
            </h2>

            <div className="space-y-6 max-w-md">
              <Input
                label="Nome"
                placeholder="Digite seu nome"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />

              <Input
                label="E-mail"
                type="email"
                placeholder="Digite seu e-mail"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />

              <Input
                label="Com erro"
                placeholder="Campo com erro"
                error="Este campo e obrigatorio"
              />

              <Input label="Desabilitado" placeholder="Campo desabilitado" disabled />
            </div>
          </section>

          {/* Textarea */}
          <section className="mb-16">
            <h2 className="text-h2 text-neutral-gray-900 mb-6 pb-2 border-b border-neutral-gray-200">
              Textarea Component
            </h2>

            <div className="space-y-6 max-w-md">
              <Textarea
                label="Mensagem"
                placeholder="Digite sua mensagem"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
              />

              <Textarea
                label="Com erro"
                placeholder="Mensagem com erro"
                error="A mensagem deve ter pelo menos 10 caracteres"
              />
            </div>
          </section>

          {/* Checkbox */}
          <section className="mb-16">
            <h2 className="text-h2 text-neutral-gray-900 mb-6 pb-2 border-b border-neutral-gray-200">
              Checkbox Component
            </h2>

            <div className="space-y-4">
              <Checkbox
                label="Eu aceito os termos e condicoes."
                checked={formData.acceptTerms}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, acceptTerms: checked as boolean })
                }
              />

              <Checkbox label="Checkbox com erro" error="Voce deve aceitar os termos" />

              <Checkbox label="Checkbox desabilitado" disabled />

              <Checkbox label="Checkbox marcado desabilitado" checked disabled />
            </div>
          </section>

          {/* Language Selector */}
          <section className="mb-16">
            <h2 className="text-h2 text-neutral-gray-900 mb-6 pb-2 border-b border-neutral-gray-200">
              Language Selector
            </h2>

            <div className="flex items-center gap-8">
              <div className="bg-neutral-dark p-4 rounded-lg">
                <p className="text-caption text-neutral-gray-300 mb-2">
                  No Header (fundo escuro)
                </p>
                <LanguageSelector />
              </div>

              <div className="bg-neutral-white p-4 rounded-lg border border-neutral-gray-200">
                <p className="text-caption text-neutral-gray-500 mb-2">
                  Fundo claro
                </p>
                <LanguageSelector />
              </div>
            </div>
          </section>

          {/* WhatsApp Button info */}
          <section className="mb-16">
            <h2 className="text-h2 text-neutral-gray-900 mb-6 pb-2 border-b border-neutral-gray-200">
              WhatsApp Button (Flutuante)
            </h2>

            <div className="bg-neutral-gray-100 p-6 rounded-lg">
              <p className="text-body text-neutral-gray-700 mb-4">
                O botao do WhatsApp esta fixo no canto inferior direito da tela.
              </p>
              <p className="text-body-sm text-neutral-gray-500">
                Role a pagina para verificar que ele permanece visivel.
              </p>
            </div>
          </section>
        </div>

        <WhatsAppButton />
      </main>

      <Footer />
    </>
  );
}
