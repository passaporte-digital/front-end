<img width="340" height="320" alt="Logo do Passaporte Digital" src="https://github.com/user-attachments/assets/507ccd53-9391-4f0e-a6e5-d1aef037d305" />

# PASSAPORTE DIGITAL — FRONT-END

![Next.js](https://img.shields.io/badge/Next.js-16.4.6-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.3.0-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Status](https://img.shields.io/badge/Status-Em_desenvolvimento-orange)

Aplicação web do **Passaporte Digital das Máquinas**, sistema de apoio à
manutenção dos equipamentos do Centro WEG/SENAI. O front-end oferece
interfaces distintas para alunos e professores e consome a API do
back-end para consultar e registrar informações.

## Objetivo

Centralizar, em uma interface web, as informações das máquinas e o fluxo
de solicitações de manutenção. O aluno pode consultar equipamentos e
acompanhar suas solicitações; o professor pode administrar máquinas,
analisar solicitações e acompanhar atendimentos e indicadores.

O front-end não acessa o banco de dados diretamente. A comunicação com
os dados persistidos é feita por meio da API REST do back-end.

## Perfis de usuário

### Aluno (`ALUNO`)

-   Visualiza a página principal com informações e situação das
    máquinas.
-   Consulta suas próprias solicitações.
-   Registra solicitações de manutenção, selecionando máquina,
    categoria/tipo, prioridade e descrição.
-   Anexa evidências à solicitação, conforme os formatos aceitos pela
    tela e pela API.
-   Acompanha o andamento da solicitação.
-   Pode cancelar uma solicitação enquanto as regras do back-end
    permitirem (o cancelamento é validado pela API).
-   Consulta e atualiza a área de perfil conforme os recursos
    disponibilizados pela aplicação.

### Professor (`PROFESSOR`)

-   Acessa o dashboard com indicadores e gráficos.
-   Consulta e cadastra máquinas.
-   Visualiza detalhes e histórico de equipamentos.
-   Consulta solicitações, filtra e abre seus detalhes.
-   Encaminha solicitações para atendimento, com prioridade/categoria e
    responsável conforme o fluxo implementado.
-   Registra e atualiza atendimentos e pareceres técnicos.
-   Consulta e atualiza a área de perfil conforme os recursos
    disponibilizados pela aplicação.

> O cadastro público implementado pela API cria usuários com perfil
> `ALUNO`. O provisionamento de contas `PROFESSOR` depende do processo
> administrativo/banco de dados adotado pelo projeto.

## Funcionalidades

### Área pública

-   Tela de login.
-   Cadastro de aluno por meio do fluxo de autenticação da API.
-   Página `/qr-code`, que gera um QR Code apontando para a página de
    login no mesmo domínio em que a página está aberta.

### Área do aluno

-   Página principal e consulta de máquinas.
-   Listagem das solicitações do aluno autenticado.
-   Visualização de detalhes da solicitação e anexos.
-   Registro de solicitação de manutenção.
-   Cancelamento de solicitação, condicionado às regras do back-end.
-   Página de perfil.

### Área do professor

-   Dashboard com indicadores de solicitações, atendimentos e máquinas.
-   Listagem de máquinas.
-   Cadastro de máquinas e envio de imagem.
-   Detalhes de máquina.
-   Histórico por equipamento, incluindo solicitações e atendimentos
    relacionados.
-   Listagem, filtros e detalhes de solicitações.
-   Fluxo de parecer técnico/atendimento.
-   Página de perfil.

## Rotas da aplicação

As pastas entre parênteses são **Route Groups** do Next.js: organizam os
arquivos, mas não aparecem no endereço da URL.

  ---------------------------------------------------------------------------------
  URL                               Acesso/área             Finalidade
  --------------------------------- ----------------------- -----------------------
  `/`                               Pública                 Exibe a tela de login.

  `/login`                          Pública                 Tela de autenticação.

  `/qr-code`                        Pública                 Gera QR Code para
                                                            acesso à tela de login.

  `/aluno/principal`                Aluno                   Página principal do
                                                            aluno.

  `/aluno/perfil`                   Aluno                   Perfil do aluno.

  `/aluno/minhas-solicitacoes`      Aluno                   Lista e acompanha
                                                            solicitações próprias.

  `/aluno/registrar-solicitacao`    Aluno                   Formulário de abertura
                                                            de solicitação.

  `/professor`                      Professor               Dashboard do professor.

  `/professor/perfil`               Professor               Perfil do professor.

  `/professor/maquinas`             Professor               Lista de máquinas.

  `/professor/maquinas/cadastro`    Professor               Cadastro de máquina.

  `/professor/maquinas/historico`   Professor               Histórico de
                                                            equipamento
                                                            selecionado.

  `/professor/maquinas/[id]`        Professor               Detalhes de uma máquina
                                                            identificada pelo ID.

  `/professor/solicitacoes`         Professor               Lista e filtra
                                                            solicitações.

  `/professor/solicitacoes/[id]`    Professor               Detalhes de uma
                                                            solicitação pelo ID.

  `/professor/parecerTecnico`       Professor               Fluxo de parecer
                                                            técnico/atendimento.
                                                            
  ---------------------------------------------------------------------------------

As rotas de interface não substituem a autorização do back-end. A API
valida o token e o perfil permitido para cada operação.

## Tecnologias

-   **Next.js 16.4.6** --- framework React e roteamento pelo App Router.
-   **React 19.3.0** --- construção da interface.
-   **TypeScript 5** --- tipagem estática.
-   **CSS Modules** --- estilos isolados por componente/página.
-   **Tailwind CSS 4** e `@tailwindcss/postcss` --- estilos
    utilitários/configuração CSS.
-   **Lucide React** --- ícones.
-   **qrcode.react** --- geração de QR Code.
-   **Jest**, **Testing Library** e **jest-environment-jsdom** ---
    infraestrutura de testes configurada no projeto.
-   **ESLint 9** e `eslint-config-next` --- análise estática.

## Estrutura de pastas

``` text
front-end/
├── public/
│   └── images/                  # Logos, ícones e imagens utilizadas na interface
├── src/
│   ├── app/
│   │   ├── (public)/             # Login e QR Code
│   │   ├── (aluno)/aluno/        # Páginas do aluno
│   │   ├── (professor)/professor/ # Páginas do professor
│   │   ├── globals.css
│   │   └── layout.tsx            # Layout raiz e fonte
│   ├── components/
│   │   └── layout/               # Cabeçalhos, rodapé e ícones reutilizáveis
│   └── features/
│       ├── api/                  # Tratamento de respostas/erros HTTP
│       ├── auth/                 # Login, sessão e tipos de autenticação
│       ├── dashboard/            # KPIs, gráficos e agregações
│       ├── maquinas/             # Serviços, tipos e componentes de máquinas
│       └── solicitacoes/         # Serviços e tipos de solicitações
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Comunicação com o back-end

O endereço base da API é configurado por `NEXT_PUBLIC_API_URL`. No
`next.config.ts`, o Next.js cria um rewrite:

``` text
/api/backend/:path*  →  ${NEXT_PUBLIC_API_URL}/:path*
```

Por padrão, o destino é `http://localhost:8080`. Assim, a interface pode
chamar a API pelo caminho relativo `/api/backend`, e o Next.js encaminha
a requisição ao Spring Boot.

Crie `.env.local` na raiz do front-end se precisar apontar para outro
endereço:

``` env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

Não coloque senhas, tokens privados ou credenciais de banco em variáveis
`NEXT_PUBLIC_*`: valores com esse prefixo podem ser disponibilizados ao
navegador.

## Pré-requisitos

-   Node.js compatível com a versão do Next.js utilizada.
-   npm.
-   Back-end em execução e banco de dados configurado para utilizar
    funcionalidades que dependem da API.
-   Git (opcional, para clonar o repositório).

## Como executar em desenvolvimento

1.  Clone/abra o repositório do front-end.
2.  Entre na pasta que contém `package.json`.
3.  Instale as dependências.
4.  Configure `.env.local` se a API não estiver em
    `http://localhost:8080`.
5.  Inicie o servidor de desenvolvimento.

``` bash
npm install
npm run dev
```

Acesse:

``` text
http://localhost:3000
```

O terminal deve indicar a URL local e a mensagem `Ready`. Mantenha o
terminal aberto enquanto desenvolve.

### Windows PowerShell

Os comandos acima também funcionam no PowerShell. Para interromper o
servidor, pressione `Ctrl + C`.

Se precisar limpar o cache local do Next.js, pare o servidor e execute:

``` powershell
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
npm run dev
```

Para testar o servidor de desenvolvimento com Webpack, em vez do bundler
padrão:

``` powershell
npx next dev --webpack --port 3000
```

## Scripts disponíveis

  -----------------------------------------------------------------------
  Comando                             Descrição
  ----------------------------------- -----------------------------------
  `npm run dev`                       Inicia o servidor de
                                      desenvolvimento.

  `npm run build`                     Gera a versão de produção.

  `npm start`                         Inicia a aplicação já compilada
                                      para produção.

  `npm run lint`                      Executa o ESLint.

  `npm test`                          Executa os testes Jest
                                      configurados.

  `npm run test:watch`                Executa os testes em modo de
                                      observação.

  `npm run test:coverage`             Executa os testes e gera relatório
                                      de cobertura.
                                      
  -----------------------------------------------------------------------

Para executar uma versão de produção local:

``` bash
npm run build
npm start
```

## Integração com o back-end

Para que login, máquinas, solicitações, anexos, atendimentos e dashboard
funcionem com dados reais, o back-end deve estar disponível e
configurado. Consulte o README do repositório `back-end` para preparar
PostgreSQL, variáveis de ambiente e serviços externos.

O front-end usa o token de autenticação nas chamadas protegidas. Em caso
de `401`, verifique a sessão/login; em caso de `403`, verifique se o
usuário possui o perfil exigido pela operação.

## Observações

-   O conteúdo apresentado depende dos dados retornados pela API. Uma
    tela carregar não significa que todos os serviços do back-end
    estejam disponíveis.
-   Não edite arquivos gerados em `.next/`; essa pasta é cache/build
    local e deve permanecer ignorada pelo Git.
-   Não versione `.env.local`, tokens ou credenciais.
-   Os nomes e estados exibidos na interface podem ser rótulos amigáveis
    para enums enviados pela API.

------------------------------------------------------------------------

**Passaporte Digital das Máquinas** — *Do problema identificado à manutenção resolvida, tudo em um só lugar.*
