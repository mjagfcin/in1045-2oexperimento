# Documento de Requisitos — Sistema de Avaliação de Alunos

## 1. Visão Geral

Sistema web para professores gerenciarem turmas, alunos e avaliações por competência (metas). Permite acompanhar o progresso individual de cada aluno em múltiplas metas pedagógicas, com notificação automática por email.

---

## 2. Atores

| Ator      | Descrição                                                       |
|-----------|-----------------------------------------------------------------|
| Professor | Usuário principal do sistema; cadastra alunos, turmas e avaliações |

---

## 3. Requisitos Funcionais

### RF01 — Gerenciamento de Alunos
- **RF01.1** O sistema deve permitir cadastrar um aluno com: Nome completo, CPF (único), Email.
- **RF01.2** O sistema deve permitir editar os dados de um aluno existente.
- **RF01.3** O sistema deve permitir remover um aluno, desde que ele não esteja matriculado em nenhuma turma ativa (ou mediante confirmação explícita).
- **RF01.4** O sistema deve exibir uma página com a listagem paginada de todos os alunos cadastrados.
- **RF01.5** O CPF deve ser validado quanto ao formato e unicidade no cadastro.

### RF02 — Gerenciamento de Turmas
- **RF02.1** O sistema deve permitir cadastrar uma turma com: Descrição do tópico (ex.: "Introdução a Programação"), Ano, Semestre (1 ou 2).
- **RF02.2** O sistema deve permitir editar os dados de uma turma.
- **RF02.3** O sistema deve permitir remover uma turma.
- **RF02.4** O sistema deve permitir matricular alunos já cadastrados em uma turma.
- **RF02.5** O sistema deve permitir remover um aluno de uma turma.
- **RF02.6** O sistema deve exibir uma página de detalhes de cada turma, mostrando seus alunos e suas avaliações.

### RF03 — Gerenciamento de Metas
- **RF03.1** O sistema deve permitir cadastrar metas avaliativas (ex.: "Requisitos", "Testes", "Implementação").
- **RF03.2** Metas são globais e se aplicam a todas as turmas.
- **RF03.3** O sistema deve permitir adicionar, editar e remover metas.

### RF04 — Avaliações
- **RF04.1** O sistema deve exibir uma tabela de avaliações por turma: linhas = alunos, colunas = metas.
- **RF04.2** Cada célula da tabela representa a avaliação de um aluno em uma meta, podendo assumir os valores:
  - **MANA** — Meta Ainda Não Atingida
  - **MPA** — Meta Parcialmente Atingida
  - **MA** — Meta Atingida
  - *(vazio)* — Não avaliado ainda
- **RF04.3** O professor deve poder preencher ou alterar a avaliação de um aluno em qualquer meta diretamente na tabela.
- **RF04.4** O sistema deve registrar data/hora da última alteração de cada avaliação.

### RF05 — Notificação por Email
- **RF05.1** Quando uma avaliação for criada ou alterada, o sistema deve agendar um email para o aluno.
- **RF05.2** O email deve ser enviado **uma única vez por dia por aluno**, consolidando todas as avaliações alteradas naquele dia em todas as turmas.
- **RF05.3** O email deve listar: nome da turma, nome da meta, conceito atribuído e data da avaliação.
- **RF05.4** O envio deve ocorrer via job agendado (ex.: cron diário às 18h).

### RF06 — Persistência
- **RF06.1** Todos os dados devem ser persistidos em MongoDB.
- **RF06.2** O sistema deve também manter exportação/importação em formato JSON para fins de backup e portabilidade.

---

## 4. Requisitos Não Funcionais

| ID    | Requisito                                                                                        |
|-------|--------------------------------------------------------------------------------------------------|
| RNF01 | Frontend em React + TypeScript                                                                   |
| RNF02 | Backend em Node.js + TypeScript (Express ou Fastify)                                             |
| RNF03 | Banco de dados MongoDB                                                                           |
| RNF04 | Testes de aceitação escritos em Gherkin (Cucumber)                                               |
| RNF05 | API RESTful com documentação OpenAPI/Swagger                                                     |
| RNF06 | Validação de CPF no frontend e no backend                                                        |
| RNF07 | Interface responsiva e acessível                                                                 |
| RNF08 | Variáveis de ambiente para credenciais (SMTP, MongoDB URI, etc.) via `.env`                      |

---

## 5. Regras de Negócio

| ID   | Regra                                                                                                    |
|------|----------------------------------------------------------------------------------------------------------|
| RN01 | CPF deve ser único no sistema                                                                            |
| RN02 | Um aluno pode estar matriculado em múltiplas turmas simultaneamente                                      |
| RN03 | Avaliações são por turma: o mesmo aluno pode ter conceitos diferentes para a mesma meta em turmas distintas |
| RN04 | O email diário consolida avaliações de **todas** as turmas do aluno alteradas no dia                     |
| RN05 | Remoção de aluno exige desmatriculá-lo de todas as turmas primeiro (ou confirmação com cascade delete)   |

---

## 6. Páginas / Telas

| Rota                        | Descrição                                              |
|-----------------------------|--------------------------------------------------------|
| `/alunos`                   | Listagem e gerenciamento de alunos                     |
| `/turmas`                   | Listagem e gerenciamento de turmas                     |
| `/turmas/:id`               | Detalhe de uma turma: alunos matriculados e avaliações |
| `/turmas/:id/avaliacoes`    | Tabela de avaliações da turma                          |
| `/metas`                    | Gerenciamento de metas avaliativas                     |

---

## 7. Cenários de Teste (Gherkin — visão macro)

```gherkin
Feature: Cadastro de Alunos
  Scenario: Cadastrar aluno com dados válidos
  Scenario: Tentar cadastrar aluno com CPF duplicado
  Scenario: Remover aluno sem matrícula em turma

Feature: Avaliação de Alunos
  Scenario: Professor preenche avaliação de um aluno em uma meta
  Scenario: Professor altera avaliação já existente
  Scenario: Tabela exibe conceitos corretos após múltiplas edições

Feature: Notificação por Email
  Scenario: Aluno recebe email consolidado ao final do dia com avaliações alteradas
  Scenario: Aluno não recebe email duplicado no mesmo dia
```
