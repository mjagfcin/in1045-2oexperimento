# Sistema de Avaliação de Alunos

Sistema web completo para gerenciamento de turmas, alunos, metas e avaliações pedagógicas.

## Estrutura

```
/
├── client/           # Frontend React + Vite
├── server/           # Backend Node.js + Express
├── tests/            # Testes Cucumber + Step definitions
├── AGENTS.md         # Instruções Copilot
└── .github/
    └── copilot-instructions.md
```

## Instalação e Configuração

### 1. Instalar MongoDB

Baixe e instale MongoDB Community Edition de https://www.mongodb.com/try/download/community

Ou use Docker:
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

### 2. Backend

```bash
cd server
npm install
npm run build
npm run dev
```

O servidor iniciará em `http://localhost:3001`

### 3. Frontend

Em outro terminal:
```bash
cd client
npm install
npm run dev
```

A aplicação abrirá em `http://localhost:3000`

### 4. Testes

Em outro terminal:
```bash
cd tests
npm install
npm test
```

## Funcionalidades

### Alunos
- ✅ Criar, listar, editar e remover alunos
- ✅ Validação de CPF único e email único
- ✅ Remoção com cascata (force=true)

### Metas
- ✅ Criar, listar, editar e remover metas
- ✅ Ordenação por ordem

### Turmas
- ✅ Criar, listar, editar e remover turmas
- ✅ Matricular e desmatricular alunos
- ✅ Visualizar alunos matriculados

### Avaliações
- ✅ Tabela alunos × metas
- ✅ Registrar conceitos (MANA, MPA, MA)
- ✅ Conceitos independentes por turma

### Notificações
- ✅ Fila de notificações na coleção `notificacoes`
- ✅ Cron job diário às 18h para consolidação
- ✅ Um email por aluno por dia com todas as avaliações alteradas

## Stack Tecnológico

| Camada    | Tecnologia                    |
|-----------|-------------------------------|
| Frontend  | React 18 + TypeScript + Vite  |
| Backend   | Express + TypeScript          |
| Database  | MongoDB + Mongoose            |
| UI        | Tailwind CSS                  |
| Queries   | TanStack Query (React Query)   |
| Forms     | React Hook Form + Zod         |
| Testes    | Cucumber (Gherkin)            |

## Endpoints da API

### Alunos
- `GET /api/alunos` - Listar alunos
- `POST /api/alunos` - Criar aluno
- `PUT /api/alunos/:id` - Editar aluno
- `DELETE /api/alunos/:id?force=true` - Remover aluno

### Metas
- `GET /api/metas` - Listar metas
- `POST /api/metas` - Criar meta
- `PUT /api/metas/:id` - Editar meta
- `DELETE /api/metas/:id` - Remover meta

### Turmas
- `GET /api/turmas` - Listar turmas
- `POST /api/turmas` - Criar turma
- `PUT /api/turmas/:id` - Editar turma
- `DELETE /api/turmas/:id` - Remover turma
- `POST /api/turmas/:id/alunos` - Matricular aluno
- `DELETE /api/turmas/:id/alunos/:alunoId` - Desmatricular aluno
- `GET /api/turmas/:id/avaliacoes` - Obter avaliações
- `PUT /api/turmas/:id/avaliacoes` - Salvar avaliação

## Variáveis de Ambiente

### Server (.env)
```
PORT=3001
MONGODB_URI=mongodb://localhost:27017/sistema_avaliacao
NODE_ENV=development
```

## Convenções

- **TypeScript estrito** em todo o código
- **camelCase** para variáveis/funções, **PascalCase** para componentes React
- **Async/await** em vez de promises ou callbacks
- **Validação Zod** obrigatória em rotas
- **Comentários em português**
- **Separação em camadas**: routes → controllers → services → models

## Próximos Passos

1. Implementar autenticação de usuário (fora do escopo atual)
2. Melhorar UI com mais componentes shadcn/ui
3. Adicionar testes unitários com Jest
4. Deploy em produção (Vercel/Heroku para frontend, Railway/Render para backend)
5. Configurar CI/CD com GitHub Actions

## Suporte

Para dúvidas sobre o desenvolvimento, consulte os arquivos:
- `AGENTS.md` - Instruções para Copilot (modo Agent)
- `.github/copilot-instructions.md` - Instruções para Copilot (modo inline)
- `REQUISITOS.md` - Requisitos funcionais
- `MODELO_DADOS.md` - Modelo de dados MongoDB