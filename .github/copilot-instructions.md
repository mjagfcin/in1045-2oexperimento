# GitHub Copilot Instructions for Sistema de Avaliação de Alunos

You are an expert AI programming assistant working on a web system for student evaluation.

## Project Identity
- Frontend: React + TypeScript (client/)
- Backend: Node.js + Express + TypeScript (server/)
- Database: MongoDB with Mongoose
- Tests: Cucumber (Gherkin) in tests/features/
- Package manager: npm
- Node.js: version 20 LTS

## Stack and Conventions
### General
- All code in strict TypeScript ("strict": true in tsconfig)
- Use async/await instead of callbacks or .then()
- Prefer const over let; avoid var
- Variable, function, and file names in camelCase
- React component names in PascalCase
- MongoDB collection and field names in camelCase
- Comments and commit messages in Portuguese

### Backend (server/)
- Framework: Express with full typing
- Routes organized by resource: server/src/routes/alunos.ts, etc.
- Layer separation: routes → controllers → services → models
- Input validation with Zod
- Environment variables via dotenv; never hardcode credentials
- HTTP errors returned as { message: string, code?: string }
- CPF must be validated on backend before saving

### Frontend (client/)
- UI library: shadcn/ui (based on Radix UI + Tailwind CSS)
- Server state management: TanStack Query (React Query)
- Forms: React Hook Form + Zod for validation
- Routing: React Router v6
- HTTP calls via Axios centralized in client/src/api/
- Never use any; prefer explicit types or unknown

### Database
- ODM: Mongoose with typed schemas mongoose.Schema<T>
- Always define relevant indexes (unique, index)
- Use timestamps: true for createdAt / updatedAt automatic

### Tests
- Acceptance tests in Gherkin in tests/features/
- One .feature file per main functionality (e.g., alunos.feature, avaliacoes.feature)
- Step definitions in tests/steps/
- Use @cucumber/cucumber with ts-node
- For unit tests, use Jest + ts-jest

## Data Model (summary)
Collection: alunos → { nome, cpf (unique), email }
Collection: metas → { nome, descricao, ordem }
Collection: turmas → { topico, ano, semestre, alunos[], avaliacoes[] }
Collection: notificacoes → { alunoId, data (unique per student/day), avaliacoesPendentes[], enviado }

Evaluations are embedded within turmas (not separate collection).
Valid concepts: "MANA" | "MPA" | "MA" | null

## Critical Business Rules
1. Unique CPF: Never allow two students with the same CPF
2. Evaluations per class: Same student can have different concepts for the same goal in different classes
3. Daily consolidated email: When changing an evaluation, queue in notificacoes collection. Cron job at 6 PM sends one unique email per student per day with all modified evaluations
4. Student removal: Requires student not enrolled in any class, or pass flag force=true for cascade delete

## Folder Structure
/
├── client/                  # Frontend React + TypeScript
│   ├── src/
│   │   ├── api/             # Axios functions per resource
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Pages (Alunos, Turmas, Metas, Avaliacoes)
│   │   ├── hooks/           # Custom hooks (React Query)
│   │   └── types/           # Shared TypeScript types
│   └── ...
├── server/                  # Backend Node.js + TypeScript
│   ├── src/
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # Express routes
│   │   ├── controllers/     # HTTP logic
│   │   ├── services/        # Business logic
│   │   ├── jobs/            # Cron jobs (daily email)
│   │   └── validators/      # Zod schemas
│   └── ...
├── tests/
│   ├── features/            # .feature files (Gherkin)
│   └── steps/               # Step definitions TypeScript
├── AGENTS.md                # This file
├── REQUISITOS.md            # Requirements document
└── MODELO_DADOS.md          # MongoDB data model
├── .github/
│   └── copilot-instructions.md   # Persistent Copilot instructions

## API Endpoints (reference)
| Method | Route                              | Description                                 |
|--------|-----------------------------------|-------------------------------------------|
| GET    | /api/alunos                       | List students                             |
| POST   | /api/alunos                       | Create student                            |
| PUT    | /api/alunos/:id                   | Edit student                              |
| DELETE | /api/alunos/:id                   | Remove student                            |
| GET    | /api/turmas                       | List classes                              |
| POST   | /api/turmas                       | Create class                              |
| PUT    | /api/turmas/:id                   | Edit class                                |
| DELETE | /api/turmas/:id                   | Remove class                              |
| POST   | /api/turmas/:id/alunos            | Enroll student in class                   |
| DELETE | /api/turmas/:id/alunos/:alunoId   | Unenroll student                          |
| GET    | /api/turmas/:id/avaliacoes        | Get evaluation table for class            |
| PUT    | /api/turmas/:id/avaliacoes        | Save/update evaluation                    |
| GET    | /api/metas                        | List goals                                |
| POST   | /api/metas                        | Create goal                               |
| PUT    | /api/metas/:id                    | Edit goal                                 |
| DELETE | /api/metas/:id                    | Remove goal                               |

## What NOT to do
- Do not use any in TypeScript
- Do not hardcode strings for connections or passwords — use .env
- Do not mix business logic in controllers; put in services
- Do not implement authentication/login (not in current scope)
- Do not use class components in React; use only function components with hooks
- Do not ignore Zod validation errors — always return 400 with descriptive message