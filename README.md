# The Clock - Agência de Turismo e Eventos

Website institucional da The Clock, uma DMC (Destination Management Company) especializada em turismo e eventos corporativos.

## Tecnologias

- **Next.js 15** - React Framework com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização utility-first
- **Framer Motion** - Animações
- **i18n** - Internacionalização (pt-BR / en-US)

## Requisitos

- Node.js 18.17 ou superior
- npm 9+ ou yarn 1.22+

## Instalação

```bash
# Clone o repositório
git clone https://github.com/Mvmmv86/theclock.git
cd theclock

# Instale as dependências
npm install
```

## Executando o Projeto

### Desenvolvimento

```bash
npm run dev
```

O servidor será iniciado em `http://localhost:3000`

Para usar uma porta diferente:

```bash
npm run dev -- -p 4000
```

### Build de Produção

```bash
# Gerar build
npm run build

# Executar build
npm run start
```

### Lint

```bash
npm run lint
```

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
│   └── en-US.json
└── types/                  # TypeScript types
public/
├── icons/                  # Ícones SVG
└── images/                 # Imagens do site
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

O site suporta dois idiomas:
- Português (pt-BR) - padrão
- Inglês (en-US)

Os textos estão em `src/locales/`. Para adicionar traduções, edite os arquivos JSON correspondentes.

## Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto (se necessário):

```env
# Exemplo de variáveis (adicione conforme necessário)
NEXT_PUBLIC_API_URL=https://api.example.com
```

## Deploy

### Vercel (Recomendado)

1. Conecte o repositório GitHub na Vercel
2. Configure as variáveis de ambiente
3. Deploy automático a cada push na branch main

### Outros provedores

```bash
npm run build
npm run start
```

O build gera arquivos estáticos em `.next/` que podem ser servidos por qualquer servidor Node.js.

## Contribuição

1. Crie uma branch: `git checkout -b feature/nome-da-feature`
2. Commit suas mudanças: `git commit -m "Adiciona nova feature"`
3. Push para a branch: `git push origin feature/nome-da-feature`
4. Abra um Pull Request

## Licença

Projeto privado - The Clock Eventos.
