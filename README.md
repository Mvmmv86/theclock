# The Clock - Agência de Turismo e Eventos

Website institucional da The Clock, uma DMC (Destination Management Company) especializada em turismo e eventos corporativos.

## Tecnologias

- **Next.js 15** - React Framework com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização utility-first
- **Framer Motion** - Animações
- **i18n** - Internacionalização (pt-BR / en-US / es-ES)

## Requisitos

- Node.js e npm (build validado com Node.js 24 e npm 11)
- PHP com OpenSSL na hospedagem para enviar e-mails pelo formulário

## Instalação

```bash
# Clone o repositório
git clone https://github.com/Mvmmv86/theclock.git
cd theclock

# Instale as dependências
npm ci
```

## Executando o Projeto

### Desenvolvimento

```bash
npm run dev
```

Abra `http://localhost:4000`. O servidor de desenvolvimento do Next.js não executa PHP.

### Build de Produção

```bash
npm run build
```

O Next.js gera o site estático em `out/`. A geração baixa a fonte Montserrat e dispensa credenciais de e-mail.

## Estrutura do Projeto

```
src/
├── app/                    # App Router (páginas)
│   ├── globals.css         # Estilos globais
│   ├── layout.tsx          # Layout principal
│   └── page.tsx            # Página inicial
├── components/
│   ├── layout/             # Header, Footer
│   ├── sections/           # Seções da landing page
│   └── ui/                 # Componentes reutilizáveis
├── contexts/               # Context providers (i18n)
├── hooks/                  # Custom hooks
├── lib/                    # Utilitários
├── locales/                # Arquivos de tradução
│   ├── pt-BR.json
│   ├── en-US.json
│   └── es-ES.json
└── types/                  # TypeScript types
public/
├── docs/                   # Políticas e termos em PDF
├── icons/                  # Ícones SVG
├── images/                 # Imagens do site
└── videos/                 # Vídeos da abertura e da seção DMC
hosting/                    # Complementos para Apache e PHP
```

## Seções do Site

1. **Hero** - Banner principal com vídeo de fundo
2. **About** - Sobre a empresa
3. **Services** - Grid de serviços oferecidos
4. **Gallery** - Galeria de imagens
5. **DMC** - Seção Destination Management Company
6. **Stats** - Estatísticas com contador animado
7. **Contact** - Formulário de contato

## Internacionalização (i18n)

O site oferece três idiomas.

- Português (pt-BR) - padrão
- Inglês (en-US)
- Espanhol (es-ES)

Os textos estão em `src/locales/`. Para adicionar traduções, edite os arquivos JSON correspondentes.

## Hospedagem com Apache e PHP

O site usa a exportação estática do Next.js. Para montar o pacote de publicação, use o conteúdo de `out/` e acrescente `hosting/.htaccess` e `hosting/api/contact.php` nos caminhos `.htaccess` e `api/contact.php` da raiz pública. Deixe a página de demonstração `test/` fora do pacote.

O formulário envia as mensagens para `/api/contact.php`. Configure `SMTP_HOST`, `SMTP_USER` (endereço de e-mail do remetente), `SMTP_PASSWORD` e `CONTACT_EMAIL` (destinatário) no ambiente do servidor PHP. Sem essa configuração, o endpoint responde com HTTP 503. Mantenha senhas e arquivos de configuração privados fora da raiz pública e do Git.

A rota antiga `/api/contact` do Next.js usa `RESEND_API_KEY` e `CONTACT_EMAIL` apenas quando executada em um servidor Next.js. A exportação estática não executa essa rota.

## Contribuição

1. Crie uma branch: `git checkout -b feature/nome-da-feature`
2. Commit suas mudanças: `git commit -m "Adiciona nova feature"`
3. Push para a branch: `git push origin feature/nome-da-feature`
4. Abra um Pull Request

## Licença

Projeto privado - The Clock Eventos.
