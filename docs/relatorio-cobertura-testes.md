# Relatório de Cobertura dos Testes da Interface

**Projeto:** Passaporte Digital das Máquinas  
**Data da execução:** 02/12/2026  
**Comando:** npm run test:coverage  
**Resultado:** 42 aprovados, 0 reprovados, 0 pendentes, em 42 testes e 9 suítes.  
**Taxa de aprovação:** 100%

## Cobertura medida pelo Jest

| Métrica | Cobertos | Total | Cobertura |
|---|---:|---:|---:|
| Statements | 2953 | 7934 | 37.21% |
| Branches | 348 | 553 | 62.92% |
| Functions | 107 | 205 | 52.19% |
| Lines | 2953 | 7934 | 37.21% |

## Evidências

O Jest gerou coverage/coverage-summary.json, coverage/lcov.info e o relatório navegável em coverage/lcov-report/index.html. O resultado da execução está em coverage/jest-results.json. A pasta coverage/ é ignorada pelo Git; este documento registra as métricas e o resultado da execução para manter a evidência resumida no repositório.

## Escopo e leitura

A coleta inclui arquivos TypeScript e TSX de src/, excluindo declarações de tipo, arquivos de tipos e barrels index.ts. Os percentuais representam cobertura estrutural de código; não substituem a matriz de cenários do plano nem indicam, por si só, a qualidade funcional dos testes.
