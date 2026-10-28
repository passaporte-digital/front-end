AGENTS.md — Passaporte Digital das Máquinas

Guia para agentes de IA (e para quem entra no projeto) trabalharem neste repositório. O projeto tem dois repositórios (front-end e back-end). Este arquivo vale para os dois: as seções marcadas com [Back-end] ou [Front-end] só se aplicam ao respectivo repositório.

Regra de ouro: quando este guia divergir do código já existente, siga o código e avise a equipe. Quando houver ambiguidade (veja a seção "Pontos em aberto"), pergunte antes de assumir.

1. Visão geral

Sistema web para solicitar e acompanhar a manutenção das máquinas do Centro WEG/SENAI. O usuário acessa por um QR Code único, faz login e vê as funcionalidades do seu perfil.

Fluxo principal: QR Code → Login → Identificação do perfil → Interface correspondente

Ciclo de uma solicitação: aluno identifica o problema → abre a solicitação (máquina, tipo, descrição, prioridade, foto opcional) → professor analisa e encaminha → atendimento é registrado (parecer técnico, ações corretivas/preventivas) → solicitação é encerrada → tudo fica no histórico.

Objetivo do produto: centralizar e padronizar os chamados, com rastreabilidade e histórico. Lema: "Do problema identificado à manutenção resolvida, tudo em um só lugar."

2. Stack
Camada	Tecnologia
Back-end	Java 21 + Spring Boot
Front-end	React + TypeScript
Banco de dados	PostgreSQL hospedado no Neon
Persistência	Spring Data JPA / Hibernate + Flyway
API	REST (JSON), documentada com Swagger/OpenAPI
Autenticação	Spring Security + JWT
QR Code	Biblioteca de geração de QR Code (acesso à plataforma e identificação de máquinas)
Testes	JUnit + Mockito (via spring-boot-starter-test)
Build	Maven
Versionamento	Git / GitHub (Git Flow)
3. Arquitetura

Monólito modular com MVC: uma única aplicação implantável, dividida em módulos funcionais.

Módulos: autenticacao, maquinas, solicitacoes, atendimentos.

[Back-end]
Cada módulo tem suas próprias camadas: controller → service → repository, mais entity (JPA) e DTOs.
Controller só recebe a requisição, valida a entrada, chama o service e devolve a resposta. Sem regra de negócio.
Service concentra regras, validações e transações (@Transactional).
Repository é o único lugar com acesso a dados (Spring Data JPA). Sem SQL espalhado pelo código.
Não existe pasta view no back-end: a View é o React.
Entidades JPA não são devolvidas direto pela API — use DTOs.
Comunicação entre módulos (contratos)

A comunicação é em memória, síncrona, por contrato — sem Kafka/RabbitMQ.

Cada módulo expõe uma interface pública (contrato) e DTOs de integração. É a única coisa que os outros módulos enxergam.
Entidades JPA, repositories e services concretos de um módulo não podem ser importados por outro módulo.
Exemplo: o módulo atendimentos atualiza o status de uma solicitação chamando SolicitacaoContract.atualizarStatus(...), nunca o repository de solicitacoes.
Se precisar de algo de outro módulo que o contrato não oferece, adicione ao contrato (com DTO) em vez de furar o encapsulamento.
[Front-end]
React + TypeScript. Sem any — tipar respostas da API, props e estados.
A View é passiva: nenhuma regra de negócio na interface. Esconder um botão por perfil é só UX; quem protege de verdade é o back-end.
Concentrar chamadas HTTP em uma camada de serviços/API tipada, não espalhadas pelos componentes.
Telas previstas: Dashboard, Solicitações, Nova Máquina, Equipamentos, Histórico e Parecer Técnico.
4. Domínio e regras de negócio
Perfis (primeira versão: ALUNO e PROFESSOR)

ALUNO pode: acessar pelo QR Code, ver status das máquinas, abrir solicitação, descrever o problema, anexar evidências, acompanhar somente as próprias solicitações. ALUNO não pode: alterar status de chamado, finalizar solicitação, alterar dados de máquinas, gerenciar usuários, acessar funções administrativas.

PROFESSOR (também chamado de professor/coordenador na documentação) pode: ver todos os chamados, analisar, alterar status, editar solicitações, definir responsável, encaminhar para manutenção/profissional especializado, registrar o atendimento, encerrar, ver histórico, cadastrar e editar máquinas, cadastrar usuários e permissões, configurar categorias e tipos de solicitação.

Autorização é sempre validada no back-end (Spring Security + JWT). Um aluno nunca deve conseguir ler solicitação de outro aluno, mesmo chamando a API direto.

Três status diferentes — não misturar
Campo	Representa	Valores
solicitacoes.status	situação do chamado	EM_ANALISE, EM_MANUTENCAO, CONCLUIDO, CANCELADO
atendimento.status	situação do serviço	(valores a definir)
maquinas.status / atendimento.status_maquina	situação do equipamento	ATIVA, EM_MANUTENCAO, PARADA
O status atual da máquina vive em maquinas.status. atendimento.status_maquina registra o que foi identificado/definido no atendimento e deve refletir em maquinas.status conforme as regras do sistema.
Máquina PARADA não deve ser usada; EM_MANUTENCAO indica solicitação/manutenção em andamento.
Exclusão

Não existe exclusão física de registros de negócio. O "D" do CRUD significa cancelar (ex.: solicitação → CANCELADO). Não crie endpoints DELETE que apaguem dados; consulte a matriz CRUD da documentação do projeto antes de criar operações.

Outras regras
Solicitação: numero é único (identificador visível do chamado); descricao tem no máximo 200 caracteres; anexos são opcionais.
Anexos: o banco guarda só a URL/caminho (url_arquivo) e o tamanho_bytes; o arquivo fica no servidor ou em storage externo. Validar limite de tamanho no envio.
Foto de máquina e de usuário: apenas URL, opcional.
atendimento.data_fim é nulo enquanto o atendimento está em andamento.
Histórico: toda solicitação encerrada permanece consultável (inclusive por máquina) para identificar problemas recorrentes.
5. Modelo de dados (PostgreSQL)

Todos os identificadores são BIGINT, chave primária autoincremental. Colunas NOT NULL são obrigatórias; UNIQUE não aceita duplicatas.

usuario: id, nome (100), email (150, único), senha_hash (255), perfil_id (FK → perfil), url_foto (500, opcional)
perfil: referenciada por usuario.perfil_id (valores iniciais ALUNO, PROFESSOR)
maquinas: id, codigo (50, único), nome (100), descricao (500, opcional), status (30), url_foto (500, opcional)
solicitacoes: id, numero (20, único), solicitante_id (FK → usuario), maquina_id (FK → maquinas), tipo (30), descricao (200), prioridade (20), status (30), criado_em (DATETIME)
anexos_solicitacao: id, solicitacao_id (FK), url_arquivo (500), tamanho_bytes
atendimento: id, solicitacao_id (FK), professor_id (FK → usuario), data_inicio, data_fim (opcional), nome_responsavel (50), prioridade (20), categoria_tecnica (50), status (50), parecer_tecnico (600), acoes_preventivas (200), acoes_corretivas (200), status_maquina (30)

Relacionamentos: uma solicitação tem vários anexos; cada solicitação pertence a um solicitante e a uma máquina; cada atendimento está ligado a uma solicitação.

[Back-end] Mudanças no schema
Evolua o schema por migrations Flyway. Nunca edite uma migration já aplicada — crie uma nova.
Os nomes de tabelas e colunas seguem a documentação (snake_case, português). Mapeie com @Table/@Column quando o nome Java diferir.
O banco (Neon) é compartilhado pela equipe: cuidado com migrations e dados de teste.
6. Fluxo de Git (Git Flow)

Branches:

main — versão estável (só recebe quando a equipe lança uma versão).
develop — integração das funcionalidades prontas.
feature/<nome> — uma por funcionalidade, criada a partir da develop.

Nomes de feature (idênticos nos dois repositórios):

feature/maquinas
feature/implementacao-usuario-login-jwt
feature/atendimento
feature/solicitacoes
feature/anexo-solicitacao

Passo a passo:

bash
git switch develop
git pull origin develop
git flow feature start <nome>        # cria feature/<nome> a partir da develop
# ...desenvolva...
git status                           # confira antes de adicionar
git add .
git commit -m "feat: adiciona tela de login"
git push -u origin feature/<nome>
# abrir PR no GitHub: base = develop, compare = feature/<nome>
# após o merge do PR:
git switch develop
git pull origin develop

Regras:

Nunca desenvolver direto na main nem na develop.
Um PR por funcionalidade, sempre para a develop, descrevendo o que foi feito e como foi testado.
Não rodar git flow feature finish antes do PR (integra localmente fora da revisão).
Commits pequenos, com prefixo convencional e mensagem clara em português: feat:, fix:, docs:, refactor:, test:, chore:.
Conferir git status antes de git add . para não incluir arquivos indevidos (build, .env, configs locais).
Atualizar a develop local antes de começar uma nova feature.
Cada integrante desenvolve front e back da funcionalidade pela qual é responsável.
7. Comandos

Confirme os comandos reais no pom.xml / package.json do repositório; os abaixo são o padrão esperado.

[Back-end]

bash
mvn test            # ou ./mvnw test, se houver wrapper
mvn spring-boot:run # sobe a API

Swagger/OpenAPI: consulte o endereço configurado no projeto (normalmente /swagger-ui.html ou /swagger-ui/index.html).

[Front-end]

bash
npm install
npm run dev     # ou o script de desenvolvimento definido no package.json
npm run build
8. Testes
[Back-end] JUnit + Mockito. Teste services isoladamente, mockando os repositories (sem banco real nos testes unitários).
Cobrir no mínimo: cadastro de máquinas, abertura de solicitações, validação de campos obrigatórios e transições de status dos chamados.
Regra nova de negócio → teste novo. Bug corrigido → teste que reproduz o bug.
Rode os testes antes de dar a tarefa como concluída e informe o resultado.
9. Convenções de código
Nomes de domínio em português sem acento (Solicitacao, Maquina, Atendimento, SolicitacaoContract); palavras-chave e termos técnicos da linguagem em inglês.
Comentários e documentação em português.
Java 21: use recursos modernos quando simplificarem (records para DTOs, por exemplo), sem reescrever código existente à toa.
Mudanças pequenas e focadas: uma funcionalidade por branch; evite refatorações grandes misturadas com feature.
Novos endpoints devem aparecer na documentação Swagger/OpenAPI.
Validar entrada na borda (Bean Validation nos DTOs) e devolver erros HTTP coerentes (400, 401, 403, 404, 409).
10. Segurança
Senhas: guardar apenas senha_hash, nunca devolver nem logar hash ou senha.
Nunca commitar segredos: string de conexão do Neon, chave do JWT, senhas, tokens. Use variáveis de ambiente / arquivos locais ignorados pelo Git.
Toda rota (exceto login e o que for público) exige JWT válido; autorização por perfil no back-end.
Upload de anexos: validar tipo e tamanho; não confiar no nome do arquivo enviado.
11. O que o agente deve e não deve fazer

Faça:

Leia o código existente e imite o padrão antes de criar algo novo.
Respeite as fronteiras entre módulos (só via contrato).
Diga quais arquivos alterou e como testou.

Não faça sem pedido explícito:

git push, abrir/mergear PR, trocar de branch ou mexer em main/develop.
Apagar dados, rodar migrations destrutivas ou alterar o banco compartilhado.
Adicionar dependências novas, trocar versões do Java/Spring/React ou mudar a arquitetura.
Criar exclusão física de registros de negócio.
12. Pontos em aberto na documentação

A documentação do projeto tem inconsistências. Não assuma — pergunte:

Status "Resolvido" × CONCLUIDO: o exemplo de uso fala em "Resolvido", mas os status definidos são EM_ANALISE, EM_MANUTENCAO, CONCLUIDO, CANCELADO. Use CONCLUIDO.
Responsável do atendimento: o texto fala em responsavel_id (nulo até designar responsável), mas a tabela atendimento tem professor_id e nome_responsavel, sem responsavel_id.
Tabela perfil: é referenciada por usuario.perfil_id, mas sua estrutura não está definida.
usuario.url_foto: a tabela diz opcional (NULL); o texto descreve como "chave estrangeira e obrigatório".
Coordenador: a documentação cita professor/coordenador, mas a primeira versão prevê só ALUNO e PROFESSOR.
Valores de atendimento.status, tipo, prioridade e categoria_tecnica: não estão enumerados.
Formato de solicitacoes.numero (ex.: SOL-2026-0001): não definido.
Nomes de tabelas: há mistura de singular (usuario, atendimento) e plural (maquinas, solicitacoes). Siga a documentação/migrations existentes.
Nome do projeto: aparece "Passaporte Digital de Sistemas" em um trecho do guia de branches; o nome correto é Passaporte Digital das Máquinas.