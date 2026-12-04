# Relatório de Cobertura dos Testes da Interface

**Projeto:** Passaporte Digital das Máquinas
**Data da execução:** 02/12/2026
**Comando:** npm run test:coverage
**Resultado:** 88 aprovados, 0 reprovados, 0 pendentes, em 88 testes e 12 suítes.
**Taxa de aprovação:** 100%

## Cobertura medida pelo Jest

| Métrica | Cobertos | Total | Cobertura |
|---|---:|---:|---:|
| Statements | 3025 | 7934 | 38,12% |
| Branches | 380 | 574 | 66,20% |
| Functions | 108 | 205 | 52,68% |
| Lines | 3025 | 7934 | 38,12% |

## Evidências

O Jest gerou `coverage/coverage-summary.json`, `coverage/lcov.info` e o relatório navegável em `coverage/lcov-report/index.html`. O resultado da execução está em `coverage/jest-results.json`.

A pasta `coverage/` é ignorada pelo Git. Este documento registra as métricas e o resultado da execução para manter a evidência resumida no repositório.

## Escopo e leitura

A coleta inclui arquivos TypeScript e TSX de `src/`, excluindo declarações de tipo, arquivos de tipos e barrels `index.ts`.

Os percentuais representam cobertura estrutural de código; não substituem a matriz de cenários do plano nem indicam, por si só, a qualidade funcional dos testes.