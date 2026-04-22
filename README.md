# Sistema de Avaliação de Alunos

Sistema web para gerenciamento de turmas, alunos e avaliações pedagógicas por metas.

---

## Stack

| Camada    | Tecnologia                                  |
|-----------|---------------------------------------------|
| Frontend  | React 18 + TypeScript + Vite                |
| Backend   | Node.js 20 + Express + TypeScript           |
| Banco     | MongoDB + Mongoose                          |
| Testes    | Cucumber (Gherkin) + Jest                   |
| UI        | shadcn/ui + Tailwind CSS                    |

---

## Estrutura de Pastas

```
/
├── client/                  # Frontend
├── server/                  # Backend
├── tests/
│   ├── features/            # Cenários Gherkin (.feature)
│   └── steps/               # Step definitions TypeScript
├── .github/
│   └── copilot-instructions.md   # Instruções persistentes do Copilot
├── AGENTS.md                # Instruções para modo Agent do Copilot
├── REQUISITOS.md            # Documento de requisitos
└── MODELO_DADOS.md          # Modelo de dados MongoDB
```

---

## Configuração do GitHub Copilot no VSCode

### Pré-requisitos
1. Extensão **GitHub Copilot** instalada no VSCode.
2. Extensão **GitHub Copilot Chat** instalada no VSCode.
3. Conta com acesso ao GitHub Copilot (individual ou via organização).

### Instruções Persistentes

Este projeto usa **dois mecanismos** para dar contexto ao Copilot:

#### 1. `.github/copilot-instructions.md` (instruções automáticas)
Lido automaticamente pelo Copilot em todas as sugestões inline e no chat.
Já está configurado neste repositório.

Para ativar no VSCode:
```
File → Preferences → Settings → buscar "copilot instructions"
✅ Github > Copilot: Use Instruction Files
```

#### 2. `AGENTS.md` (modo Agent/Workspace)
Usado quando você abre o Chat do Copilot no modo **Agent** (`@workspace`).

No VSCode, abra o Copilot Chat e use:
```
@workspace /new Crie o modelo Mongoose para a coleção de alunos
```

O Copilot vai considerar o `AGENTS.md` como contexto do workspace.

---

## Como Usar o Copilot Neste Projeto

### Sugestões inline
Simplesmente comece a digitar. O Copilot vai sugerir código alinhado com as convenções do projeto.

### Chat com contexto do arquivo atual
```
Ctrl+Shift+I (ou Cmd+Shift+I no Mac)
```
Exemplo de prompt:
> "Implemente o controller de alunos seguindo o padrão do projeto"

### Modo Agent (tarefas maiores)
```
@workspace Crie o serviço de notificações com a lógica de consolidação diária de emails
```

### Dicas de Prompt para Este Projeto

| O que você quer              | Prompt sugerido                                                                                   |
|------------------------------|---------------------------------------------------------------------------------------------------|
| Criar um novo endpoint       | `Crie o endpoint POST /api/turmas/:id/alunos com validação Zod e tratamento de erros`             |
| Criar componente React       | `Crie o componente TabelaAvaliacoes que recebe uma turma e exibe alunos x metas em uma tabela`    |
| Escrever teste Gherkin       | `Escreva os cenários Gherkin para o gerenciamento de turmas`                                      |
| Implementar step definitions | `Implemente as step definitions para o arquivo avaliacoes.feature`                                |
| Criar schema Mongoose        | `Crie o schema Mongoose para a coleção turmas conforme o MODELO_DADOS.md`                         |

---

## Iniciando o Desenvolvimento

### 1. Clone o repositório e instale dependências

```bash
# Backend
cd server && npm install

# Frontend
cd client && npm install

# Testes
cd tests && npm install
```

### 2. Configure as variáveis de ambiente

```bash
cp server/.env.example server/.env
# Edite server/.env com suas credenciais MongoDB e SMTP
```

### 3. Inicie os servidores

```bash
# Backend (porta 3001)
cd server && npm run dev

# Frontend (porta 5173)
cd client && npm run dev
```

### 4. Execute os testes

```bash
# Testes de aceitação (Cucumber)
cd tests && npm test

# Testes unitários
cd server && npm test
```

---

## Variáveis de Ambiente (`server/.env`)

```env
MONGODB_URI=mongodb://localhost:27017/avaliacoes
PORT=3001

# Email (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu@email.com
SMTP_PASS=sua_senha_de_app

# Cron job (horário de envio do email diário)
EMAIL_CRON_SCHEDULE="0 18 * * *"
```
