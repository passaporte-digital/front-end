<img width="340" height="320" alt="Logo do Passaporte Digital" src="https://github.com/user-attachments/assets/507ccd53-9391-4f0e-a6e5-d1aef037d305" />

# PASSAPORTE DIGITAL — FRONT-END

![Next.js](https://img.shields.io/badge/Next.js-16.4.2-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.3.0-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?logo=tailwindcss&logoColor=white)
![Status](https://img.shields.io/badge/Status-Em_desenvolvimento-orange)

Aplicação de interface do **Passaporte Digital das Máquinas**, solução desenvolvida para apoiar a solicitação e o acompanhamento de manutenção de máquinas e equipamentos do Centro WEG/SENAI.

Este repositório contém a aplicação web: páginas de acesso, geração de QR Code, áreas de aluno e professor, dashboards, componentes visuais e serviços responsáveis pela comunicação com a API.

## Objetivo

Oferecer uma interface única e organizada para que os usuários acessem as funcionalidades do Passaporte Digital de acordo com seu perfil. O front-end apresenta informações das máquinas, permite navegar pelas telas de gerenciamento e acompanha os dados disponibilizados pelo back-end.

## Funcionalidades presentes no front-end

- **Acesso e login:** formulário de autenticação e tratamento do token retornado pela API.
- **QR Code:** geração de um QR Code que aponta para a página de login no mesmo domínio em que a aplicação está aberta, com opção de impressão.
- **Área do aluno:** painel com indicadores, mapa de máquinas e seleção de equipamentos.
- **Área do professor:** dashboard com indicadores e gráficos.
- **Máquinas:** listagem, cadastro, consulta de detalhes e tela de histórico de equipamentos.
- **Componentes reutilizáveis:** cabeçalho, rodapé, barras laterais, ícones SVG, cartões e componentes de gráficos.
- **Serviços de integração:** módulos de autenticação, máquinas e solicitações para comunicação HTTP com o back-end.

> Algumas telas e indicadores ainda utilizam dados demonstrativos ou dependem de endpoints do back-end. A presença de uma tela no front-end não significa, por si só, que o fluxo esteja integrado e concluído de ponta a ponta.

## Perfis de usuário

### Aluno

A interface do aluno contém o painel principal, com indicadores e mapa para visualizar a situação dos equipamentos. O escopo do projeto também prevê registrar solicitações e acompanhar os próprios chamados, conforme os endpoints e as telas forem integrados.

### Professor/Coordenador

A interface do professor contém dashboard, listagem de máquinas, cadastro, consulta de detalhes e histórico. As permissões efetivas dependem da autenticação e das regras aplicadas pela API.

## Rotas da aplicação

As pastas entre parênteses, como `(public)`, `(aluno)` e `(professor)`, são grupos de rotas do App Router e não aparecem no endereço do navegador.

| Rota | Finalidade |
|---|---|
| `/` | Redireciona/renderiza a tela de login. |
| `/login` | Tela pública de autenticação. |
| `/qr-code` | Gera e permite imprimir o QR Code de acesso ao login. |
| `/aluno/principal` | Painel principal do aluno. |
| `/professor` | Dashboard do professor. |
| `/professor/maquinas` | Listagem de máquinas. |
| `/professor/maquinas/cadastro` | Cadastro de máquina. |
| `/professor/maquinas/historico` | Consulta de histórico de equipamentos. |
| `/professor/maquinas/[id]` | Detalhes de uma máquina identificada pelo ID. |

As rotas de registro e consulta de solicitações do aluno fazem parte do escopo funcional, mas não aparecem como páginas implementadas no snapshot do front-end utilizado para este README.

## Tecnologias

- **Next.js 16.4.2** — framework React e App Router.
- **React 19.3.0** — biblioteca para construção da interface.
- **TypeScript 5.x** — tipagem estática.
- **Tailwind CSS 4.x** — estilos utilitários.
- **CSS Modules** — estilos locais de componentes e páginas.
- **qrcode.react 4.2.0** — geração do QR Code em SVG.
- **ESLint 9** — análise estática e padronização do código.
- **PostCSS + @tailwindcss/postcss** — processamento do Tailwind CSS 4.
- **PostgreSQL (via back-end)** — banco relacional utilizado pelo sistema; o front-end acessa os dados exclusivamente pela API REST.

## Estrutura do projeto

```text
front-end/
├── public/
│   └── images/                 # Logotipos, imagens, ícones e mapa
├── src/
│   ├── app/                    # Rotas e layouts do App Router
│   │   ├── (public)/           # Login e QR Code
│   │   ├── (aluno)/            # Área do aluno
│   │   └── (professor)/        # Área do professor
│   ├── components/
│   │   ├── layout/             # Header, Footer, Sidebar e ícones
│   │   └── ui/                 # Componentes de interface
│   └── features/
│       ├── anexos/
│       ├── auth/               # Login, hook, tipos e serviço de autenticação
│       ├── dashboard/          # KPIs, gráficos, dados e utilitários
│       ├── historico/
│       ├── maquinas/           # Tipos, componentes e serviços de máquinas
│       ├── parecer-tecnico/
│       ├── perfil/
│       └── solicitacoes/       # Tipos e serviço de solicitações
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
└── tsconfig.json
```

## Como executar

### Pré-requisitos

- Node.js **20.9 ou superior**.
- npm (instalado junto com o Node.js).
- Back-end disponível quando for testar funcionalidades que consomem a API.

Consulte os [requisitos oficiais do Next.js](https://nextjs.org/docs/app/getting-started/installation).

### 1. Clone o repositório

Use a URL do repositório disponibilizada pela organização:

```bash
git clone <URL_DO_REPOSITORIO_FRONT_END>
cd front-end
```

Se o Git criar uma pasta com outro nome, entre nela antes de continuar.

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure a URL do back-end

Crie um arquivo `.env.local` na raiz do front-end:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

O valor padrão configurado em `next.config.ts` também é `http://localhost:8080`. Altere-o quando a API estiver hospedada em outro endereço. Evite colocar `/` no final da URL.

Não inclua senhas, tokens ou credenciais nesse arquivo e não o envie ao Git. O `.env.local` deve permanecer local.

### 4. Inicie o ambiente de desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento com Next.js. |
| `npm run build` | Gera a versão de produção. |
| `npm run start` | Inicia a aplicação já compilada. |
| `npm run lint` | Executa o ESLint. |

Para validar uma versão de produção localmente:

```bash
npm run build
npm run start
```

## Integração com o back-end

O front-end utiliza `NEXT_PUBLIC_API_URL` como endereço-base da API. O `next.config.ts` também configura um proxy para encaminhar chamadas de `/api/backend/:path*` ao back-end, ajudando a manter chamadas protegidas no mesmo domínio do front-end. O banco utilizado pelo sistema é PostgreSQL, mas a conexão com ele é responsabilidade exclusiva do back-end; o navegador não deve receber credenciais nem acessar o banco diretamente.

Entre os caminhos consultados pelos serviços do front-end estão:

- `POST /auth/login` — autenticação;
- `GET /users/me` — consulta do usuário autenticado;
- `GET /maquinas` — listagem de máquinas;
- `GET /solicitacoes` — listagem de solicitações.

Esses caminhos representam o contrato esperado pelo front-end. Eles precisam corresponder aos endpoints efetivamente disponibilizados pela versão do back-end em execução. Consulte o README do repositório `back-end` e a documentação OpenAPI para conferir a implementação atual.

## Dados demonstrativos

Algumas partes do front-end possuem dados locais de demonstração, especialmente para permitir a visualização de telas enquanto a integração com a API está em andamento. Antes de utilizar a aplicação em um ambiente real, confirme quais serviços estão conectados ao back-end e substitua os dados demonstrativos quando necessário.

## Repositório relacionado

O back-end da solução está no repositório separado **back-end** da organização `passaporte-digital`. Os dois projetos devem utilizar a mesma definição de rotas, formatos JSON e regras de autenticação.

---

**Passaporte Digital das Máquinas** — *Do problema identificado à manutenção resolvida, tudo em um só lugar.*
