# Plano de Testes da Interface Web

**Projeto:** Passaporte Digital das Máquinas  
**Escopo:** testes unitários da interface do front-end Next.js  
**Versão:** 1.0  
**Status:** planejamento; a execução e as evidências serão registradas após a implementação da suíte automatizada.

## 1. Objetivo

Definir cenários reproduzíveis para verificar os componentes, formulários e funções utilitárias mais importantes da interface. Os testes devem confirmar o comportamento visível e as chamadas feitas pelo front-end, isolando respostas HTTP e dados de teste para não depender da API ou do banco compartilhado.

## 2. Escopo

Inclui login e navegação por perfil, cadastro e consulta de solicitações, cancelamento, validação de anexos, cadastro de máquinas, envio de parecer técnico e funções utilitárias do dashboard e de mensagens de erro.

A autorização real, as regras de negócio no banco e a integração ponta a ponta com serviços externos não são validadas por este plano unitário; permanecem responsabilidade dos testes do back-end e dos testes integrados correspondentes.

## 3. Estratégia e preparação

- **Componentes e formulários:** renderizar com React Testing Library, interagir como usuário (digitação, seleção e clique) e verificar conteúdo, estados e acessibilidade.
- **Serviços HTTP:** mockar `fetch` e os serviços dependentes; verificar método, URL, cabeçalhos, payload e resposta/mensagem apresentada.
- **Funções utilitárias:** testar entradas típicas, vazias, inválidas e limites com asserções diretas.
- **Isolamento:** usar dados fictícios, limpar mocks e estado entre casos e não utilizar credenciais, tokens ou dados reais.
- **Padrão:** nomear casos com `deve...Quando...` e organizar cada caso em Preparação, Ação e Verificação.
- **Execução planejada:** Jest e React Testing Library, conforme a entrega de suíte automatizada. Este documento não configura essas dependências.

## 4. Matriz de cenários

| ID | Alvo no código | Preparação e ação | Resultado esperado | Prioridade |
|---|---|---|---|---|
| UI-001 | `src/features/auth/components/LoginForm.tsx`, `src/features/auth/hooks/useLogin.ts` | Preencher credenciais válidas e enviar; simular login e perfil PROFESSOR. | Token é usado para buscar o perfil e a navegação vai para `/professor`; estado de envio termina. | Alta |
| UI-002 | Login e `useLogin` | Repetir login bem-sucedido para perfil ALUNO. | Navega para `/aluno/principal`. | Alta |
| UI-003 | `src/features/auth/services/auth.service.ts` | Simular 401/403 no login. | Exibe mensagem de credenciais inválidas, não navega e não mantém sessão autenticada. | Alta |
| UI-004 | Login e `useLogin` | Simular falha ao consultar o perfil ou perfil desconhecido após login. | Não redireciona para uma área protegida e limpa o token recém-criado. | Alta |
| UI-005 | `src/app/(aluno)/aluno/registrar-solicitacao/page.tsx` | Abrir formulário e simular carregamento das máquinas; depois devolver lista válida. | Estado de carregamento termina e as máquinas recebidas ficam selecionáveis. | Alta |
| UI-006 | Formulário de registro de solicitação | Tentar enviar sem máquina, categoria, prioridade ou descrição. | Validação impede o envio e indica os campos obrigatórios, sem chamar o serviço. | Alta |
| UI-007 | Formulário e `registrarSolicitacao` | Preencher campos válidos e enviar; simular resposta de sucesso. | Payload contém máquina, categoria, prioridade e descrição; confirmação aparece e o formulário é limpo. | Alta |
| UI-008 | `selecionarArquivos` na tela de registro | Selecionar arquivo com tipo não permitido ou acima de 10 MB. | Arquivo não é anexado e uma mensagem orienta os formatos/tamanho permitidos. | Média |
| UI-009 | Formulário de registro | Simular erro HTTP ao carregar máquinas ou registrar solicitação. | Mensagem amigável aparece; nenhuma resposta técnica não tratada é mostrada. | Alta |
| UI-010 | `src/app/(aluno)/aluno/minhas-solicitacoes/page.tsx` | Simular carregamento com solicitações e depois lista vazia. | Mostra carregamento e, ao final, lista ou estado vazio apropriado. | Alta |
| UI-011 | Listagem de solicitações do aluno | Aplicar busca, filtros por status/período e paginação com massa de dados controlada. | A lista corresponde aos filtros e a página selecionada; não há registros de fora do critério. | Média |
| UI-012 | Detalhe e cancelamento de solicitação do aluno | Abrir detalhe; cancelar uma solicitação elegível e simular sucesso. | Detalhe correto é mostrado, serviço recebe o identificador e a lista reflete a resposta. | Alta |
| UI-013 | Cancelamento de solicitação do aluno | Simular 401, 403, 404 ou 409 no cancelamento. | Mensagem adequada aparece, a tela permanece estável e não marca cancelamento como concluído. | Alta |
| UI-014 | `src/app/(professor)/professor/maquinas/cadastro/page.tsx` | Enviar cadastro válido, simulando resposta de sucesso. | Serviço recebe os campos preenchidos e a confirmação de cadastro é exibida. | Alta |
| UI-015 | Formulário de cadastro de máquina | Selecionar imagem válida e depois arquivo inválido/maior que o limite. | Imagem válida é aceita; arquivo inválido é recusado com feedback e não é enviado. | Média |
| UI-016 | `src/app/(professor)/professor/solicitacoes/page.tsx` | Simular lista carregada, erro HTTP e ação “Tentar novamente”. | Mostra dados; em erro, alerta e opção de nova tentativa; nova tentativa atualiza a tela. | Alta |
| UI-017 | `src/app/(professor)/professor/parecerTecnico/page.tsx` | Preencher parecer com dados válidos e simular sucesso. | Requisição contém os campos esperados, inclusive data local de conclusão, e feedback de sucesso aparece. | Alta |
| UI-018 | Formulário de parecer técnico | Enviar sem campos obrigatórios ou com data de conclusão futura. | Envio é bloqueado e a mensagem de validação é apresentada. | Alta |
| UI-019 | `src/features/dashboard/utils/agregacoes.ts` | Testar contagem por status, resumo de indicadores e distribuição por categoria/status de máquina com dados conhecidos, lista vazia e valores desconhecidos. | Totais e grupos correspondem aos dados; lista vazia e status desconhecido não causam exceção nem contagem incorreta. | Média |
| UI-020 | `src/features/dashboard/utils/grafico.ts` | Testar eixo sem dados, valores zero, valores positivos e posição no limite do gráfico. | Marcas e posições são finitas, ordenadas e respeitam o intervalo esperado. | Média |
| UI-021 | `src/features/api/mensagemErroHttp.ts` | Simular respostas 400, 401, 403, 404, 409, 413, 500 e corpo inválido/ausente. | Cada status gera mensagem compreensível; detalhe de validação é preservado quando disponível; falha 5xx não expõe stack trace. | Alta |

## 5. Critérios de conclusão

1. Todos os casos da matriz têm implementação correspondente na suíte automatizada, ou uma justificativa registrada para eventual exclusão.
2. Cada caso valida resultado observável: conteúdo/estado da tela, navegação, chamada HTTP ou valor utilitário.
3. A suíte roda isoladamente, sem API real, banco compartilhado, credenciais ou dados pessoais.
4. Falhas e casos bloqueados são registrados com ID do cenário, motivo e evidência da execução.

## 6. Registro da execução

A execução deverá ser anexada a este plano ou registrada em relatório associado, preenchendo para cada ID: data, resultado (Aprovado/Reprovado/Bloqueado), evidência/log e observação do desvio. O status deste documento deve ser atualizado para **executado** somente após a suíte do tópico 4 estar disponível e os cenários correspondentes terem sido rodados.

## 7. Estado atual observado

Na revisão do repositório, foi encontrado `tests/login.test.mjs`, com cenários de login executados por `node:test`. O `package.json` ainda não declara comando de testes nem dependências Jest/React Testing Library. Isso fica registrado como pré-requisito para a entrega da suíte automatizada; este plano não altera a configuração do projeto.
