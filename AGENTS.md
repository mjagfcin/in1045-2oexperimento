# AGENTS.md — Instruções para o GitHub Copilot Agent

> Este arquivo configura o comportamento do GitHub Copilot (modo Agent/Chat) para este projeto.
> Coloque este arquivo na raiz do repositório.

---

## Identidade do Projeto

Você está trabalhando em um **Sistema Web de Avaliação de Alunos**.

- **Frontend:** React + TypeScript (pasta `client/`)
- **Backend:** Node.js + TypeScript com Express (pasta `server/`)
- **Banco de dados:** MongoDB com Mongoose
- **Testes de aceitação:** Cucumber (Gherkin) em `tests/features/`
- **Gerenciador de pacotes:** npm
- **Node.js:** versão 20 LTS

---

## Stack e Convenções

### Geral
- Todo código deve ser escrito em **TypeScript estrito** (`"strict": true` no tsconfig).
- Use `async/await` em vez de callbacks ou `.then()`.
- Prefira `const` a `let`; evite `var`.
- Nomes de variáveis, funções e arquivos em **camelCase**.
- Nomes de componentes React em **PascalCase**.
- Nomes de coleções e campos MongoDB em **camelCase**.
- Comentários e mensagens de commit em **português**.

### Backend (`server/`)
- Framework: **Express** com tipagem completa.
- Rotas organizadas por recurso: `server/src/routes/alunos.ts`, `server/src/routes/turmas.ts`, etc.
- Separação em camadas: `routes` → `controllers` → `services` → `models`.
- Validação de entrada com **Zod**.
- Variáveis de ambiente via `dotenv`; nunca hardcode credenciais.
- Erros HTTP retornados com `{ message: string, code?: string }`.
- CPF deve ser validado no backend antes de salvar.

### Frontend (`client/`)
- Biblioteca de componentes: **shadcn/ui** (baseada em Radix UI + Tailwind CSS).
- Gerenciamento de estado de servidor: **TanStack Query (React Query)**.
- Formulários: **React Hook Form** + **Zod** para validação.
- Roteamento: **React Router v6**.
- Chamadas HTTP via **Axios** centralizado em `client/src/api/`.
- Nunca use `any`; prefira tipos explícitos ou `unknown`.

### Banco de Dados
- ODM: **Mongoose** com schemas tipados via `mongoose.Schema<TipoDocumento>`.
- Sempre defina índices relevantes no schema (`unique`, `index`).
- Use `timestamps: true` nos schemas para `criadoEm` / `atualizadoEm` automáticos.

### Testes
- Testes de aceitação em Gherkin na pasta `tests/features/`.
- Um arquivo `.feature` por funcionalidade principal (ex.: `alunos.feature`, `avaliacoes.feature`).
- Step definitions em `tests/steps/`.
- Use `@cucumber/cucumber` com `ts-node`.
- Para testes unitários, use **Jest** + **ts-jest**.

---

## Modelo de Dados (resumo)

```
Coleção: alunos       → { nome, cpf (único), email }
Coleção: metas        → { nome, descricao, ordem }
Coleção: turmas       → { topico, ano, semestre, alunos[], avaliacoes[] }
Coleção: notificacoes → { alunoId, data (único por aluno/dia), avaliacoesPendentes[], enviado }
```

Avaliações são **embutidas** dentro de `turmas` (não coleção separada).
Conceitos válidos: `"MANA"` | `"MPA"` | `"MA"` | `null`.

---

## Regras de Negócio Críticas

1. **CPF único:** Nunca permita dois alunos com o mesmo CPF.
2. **Avaliações por turma:** O mesmo aluno pode ter conceitos diferentes para a mesma meta em turmas distintas.
3. **Email diário consolidado:** Ao alterar uma avaliação, enfileire na coleção `notificacoes`. Um cron job às 18h envia **um único email por aluno por dia** com todas as avaliações modificadas.
4. **Remoção de aluno:** Exige que o aluno não esteja matriculado em nenhuma turma, ou deve-se passar a flag `force=true` para cascade delete.

---

## Estrutura de Pastas

```
/
├── client/                  # Frontend React + TypeScript
│   ├── src/
│   │   ├── api/             # Funções Axios por recurso
│   │   ├── components/      # Componentes reutilizáveis
│   │   ├── pages/           # Páginas (Alunos, Turmas, Metas, Avaliações)
│   │   ├── hooks/           # Custom hooks (React Query)
│   │   └── types/           # Tipos TypeScript compartilhados
│   └── ...
├── server/                  # Backend Node.js + TypeScript
│   ├── src/
│   │   ├── models/          # Schemas Mongoose
│   │   ├── routes/          # Rotas Express
│   │   ├── controllers/     # Lógica HTTP
│   │   ├── services/        # Regras de negócio
│   │   ├── jobs/            # Cron jobs (email diário)
│   │   └── validators/      # Schemas Zod
│   └── ...
├── tests/
│   ├── features/            # Arquivos .feature (Gherkin)
│   └── steps/               # Step definitions TypeScript
├── AGENTS.md                # Este arquivo
├── REQUISITOS.md            # Documento de requisitos
└── MODELO_DADOS.md          # Modelo de dados MongoDB
```

---

## Endpoints da API (referência)

| Método | Rota                              | Descrição                                 |
|--------|-----------------------------------|-------------------------------------------|
| GET    | /api/alunos                       | Listar alunos                             |
| POST   | /api/alunos                       | Criar aluno                               |
| PUT    | /api/alunos/:id                   | Editar aluno                              |
| DELETE | /api/alunos/:id                   | Remover aluno                             |
| GET    | /api/turmas                       | Listar turmas                             |
| POST   | /api/turmas                       | Criar turma                               |
| PUT    | /api/turmas/:id                   | Editar turma                              |
| DELETE | /api/turmas/:id                   | Remover turma                             |
| POST   | /api/turmas/:id/alunos            | Matricular aluno na turma                 |
| DELETE | /api/turmas/:id/alunos/:alunoId   | Desmatricular aluno                       |
| GET    | /api/turmas/:id/avaliacoes        | Obter tabela de avaliações da turma       |
| PUT    | /api/turmas/:id/avaliacoes        | Salvar/atualizar avaliação                |
| GET    | /api/metas                        | Listar metas                              |
| POST   | /api/metas                        | Criar meta                                |
| PUT    | /api/metas/:id                    | Editar meta                               |
| DELETE | /api/metas/:id                    | Remover meta                              |

---

## O que NÃO fazer

- Não use `any` em TypeScript.
- Não hardcode strings de conexão ou senhas — use `.env`.
- Não misture lógica de negócio em controllers; coloque em services.
- Não implemente autenticação/login (fora do escopo atual).
- Não use `class components` no React; use apenas function components com hooks.
- Não ignore erros de validação do Zod — sempre retorne 400 com mensagem descritiva.
