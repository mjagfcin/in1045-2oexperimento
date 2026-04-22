# Modelo de Dados — Sistema de Avaliação de Alunos

## Banco de dados: MongoDB

---

## Coleções

### 1. `alunos`

Armazena os dados cadastrais de cada aluno.

```json
{
  "_id": "ObjectId",
  "nome": "string",          // Nome completo
  "cpf": "string",           // CPF formatado, único (índice único)
  "email": "string",         // Email do aluno
  "criadoEm": "Date",
  "atualizadoEm": "Date"
}
```

**Índices:**
- `cpf`: único

---

### 2. `metas`

Define as metas avaliativas globais do sistema.

```json
{
  "_id": "ObjectId",
  "nome": "string",          // Ex.: "Requisitos", "Testes", "Implementação"
  "descricao": "string",     // Descrição opcional da meta
  "ordem": "number",         // Ordem de exibição na tabela
  "criadoEm": "Date",
  "atualizadoEm": "Date"
}
```

---

### 3. `turmas`

Representa uma turma com seus alunos matriculados e as avaliações desses alunos.

```json
{
  "_id": "ObjectId",
  "topico": "string",        // Ex.: "Introdução a Programação"
  "ano": "number",           // Ex.: 2024
  "semestre": "number",      // 1 ou 2
  "alunos": [
    {
      "alunoId": "ObjectId", // Referência a alunos._id
      "matriculadoEm": "Date"
    }
  ],
  "avaliacoes": [
    {
      "alunoId": "ObjectId",   // Referência a alunos._id
      "metaId": "ObjectId",    // Referência a metas._id
      "conceito": "string",    // "MANA" | "MPA" | "MA" | null
      "atualizadoEm": "Date",  // Data/hora da última alteração
      "notificadoEm": "Date"   // Data em que o email foi enviado (para controle de dedup)
    }
  ],
  "criadoEm": "Date",
  "atualizadoEm": "Date"
}
```

**Índices:**
- `{ ano, semestre, topico }`: índice composto para buscas

---

### 4. `notificacoes` *(fila de emails pendentes)*

Controla o envio consolidado diário por aluno. Evita emails duplicados no mesmo dia.

```json
{
  "_id": "ObjectId",
  "alunoId": "ObjectId",       // Referência a alunos._id
  "data": "Date",              // Data do dia (sem hora) — chave de dedup
  "avaliacoesPendentes": [
    {
      "turmaId": "ObjectId",
      "metaId": "ObjectId",
      "conceito": "string",    // "MANA" | "MPA" | "MA"
      "alteradoEm": "Date"
    }
  ],
  "enviado": "boolean",        // false = pendente, true = já enviado
  "enviadoEm": "Date"
}
```

**Índices:**
- `{ alunoId, data }`: único — garante no máximo 1 registro por aluno por dia

---

## Diagrama de Relacionamentos

```
alunos (1) ──────────────────────────── (N) turmas.alunos[].alunoId
metas  (1) ──────────────────────────── (N) turmas.avaliacoes[].metaId
alunos (1) ──────────────────────────── (N) turmas.avaliacoes[].alunoId
alunos (1) ──────────────────────────── (N) notificacoes.alunoId
turmas (1) ──────────────────────────── (N) notificacoes.avaliacoesPendentes[].turmaId
metas  (1) ──────────────────────────── (N) notificacoes.avaliacoesPendentes[].metaId
```

---

## Decisões de Design

| Decisão | Justificativa |
|--------|---------------|
| Avaliações embutidas em `turmas` | Avaliações são inseparáveis do contexto de uma turma; evita joins desnecessários |
| Coleção `notificacoes` separada | Permite controle fino do ciclo de vida do email diário por aluno sem poluir `turmas` |
| Metas globais | Metas são reaproveitadas em todas as turmas; consistência de nomenclatura |
| `cpf` como índice único em `alunos` | Garante integridade sem precisar de lógica adicional na aplicação |
| Campo `notificadoEm` em avaliações | Permite auditoria de qual versão do conceito foi comunicada ao aluno |

---

## Exemplo — Documento de turma populado

```json
{
  "_id": "6650a1b2c3d4e5f601234567",
  "topico": "Introdução a Programação",
  "ano": 2024,
  "semestre": 1,
  "alunos": [
    { "alunoId": "6650a1b2c3d4e5f600000001", "matriculadoEm": "2024-02-01T10:00:00Z" },
    { "alunoId": "6650a1b2c3d4e5f600000002", "matriculadoEm": "2024-02-01T10:05:00Z" }
  ],
  "avaliacoes": [
    {
      "alunoId": "6650a1b2c3d4e5f600000001",
      "metaId":  "6650a1b2c3d4e5f6000000a1",
      "conceito": "MA",
      "atualizadoEm": "2024-04-10T14:30:00Z",
      "notificadoEm": "2024-04-10T18:00:00Z"
    },
    {
      "alunoId": "6650a1b2c3d4e5f600000001",
      "metaId":  "6650a1b2c3d4e5f6000000a2",
      "conceito": "MPA",
      "atualizadoEm": "2024-04-10T14:32:00Z",
      "notificadoEm": "2024-04-10T18:00:00Z"
    },
    {
      "alunoId": "6650a1b2c3d4e5f600000002",
      "metaId":  "6650a1b2c3d4e5f6000000a1",
      "conceito": "MANA",
      "atualizadoEm": "2024-04-11T09:15:00Z",
      "notificadoEm": null
    }
  ],
  "criadoEm": "2024-02-01T09:00:00Z",
  "atualizadoEm": "2024-04-11T09:15:00Z"
}
```
