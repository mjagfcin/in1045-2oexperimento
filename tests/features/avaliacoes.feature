# tests/features/avaliacoes.feature

Feature: Avaliação de Alunos por Metas
  Como professor
  Quero registrar e alterar avaliações de alunos em cada meta
  Para acompanhar o progresso da turma

  Background:
    Given que existem as metas "Requisitos", "Testes" e "Implementação"
    And que existe a turma "Engenharia de Software 2024/1"
    And que os alunos "Ana Costa" e "Bruno Neves" estão matriculados nessa turma

  Scenario: Professor preenche avaliação de um aluno em uma meta
    When o professor atribui o conceito "MA" para "Ana Costa" na meta "Requisitos" da turma
    Then a tabela de avaliações deve mostrar "MA" para "Ana Costa" na coluna "Requisitos"

  Scenario: Tabela exibe todos os alunos e metas da turma
    When eu acesso a tabela de avaliações da turma "Engenharia de Software 2024/1"
    Then a tabela deve ter 2 linhas de alunos
    And a tabela deve ter as colunas "Requisitos", "Testes" e "Implementação"