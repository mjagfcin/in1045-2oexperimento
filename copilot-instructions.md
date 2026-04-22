# GitHub Copilot Instructions

<!-- 
  Este arquivo é lido automaticamente pelo GitHub Copilot no VSCode.
  Coloque-o em: .github/copilot-instructions.md
  Referência: https://docs.github.com/en/copilot/customizing-copilot/adding-repository-instructions-for-github-copilot
-->

## Contexto do Projeto

Sistema web de avaliação de alunos por metas pedagógicas.
Stack: React + TypeScript (frontend), Node.js + Express + TypeScript (backend), MongoDB + Mongoose.
Testes de aceitação: Cucumber com Gherkin.

## Regras de Código

- TypeScript estrito em todo o projeto (`strict: true`).
- Sempre use `async/await`; nunca use callbacks.
- Componentes React: function components com hooks, nunca class components.
- Formulários com React Hook Form + validação Zod.
- Chamadas HTTP com Axios; nunca use fetch diretamente.
- Backend em camadas: routes → controllers → services → models.
- Validação de entrada com Zod antes de qualquer operação de banco.
- Variáveis de ambiente via dotenv; nunca hardcode credenciais.
- Mongoose schemas com `timestamps: true`.
- Comentários em português.

## Conceitos de Avaliação

Os únicos valores válidos para avaliação são:
- `"MANA"` = Meta Ainda Não Atingida
- `"MPA"` = Meta Parcialmente Atingida
- `"MA"` = Meta Atingida
- `null` = Não avaliado

## Regra de Email

Ao alterar uma avaliação, NÃO envie o email imediatamente.
Insira/atualize um documento na coleção `notificacoes` com `enviado: false`.
Um cron job separado (`server/src/jobs/emailDiario.ts`) envia os emails consolidados uma vez por dia.
