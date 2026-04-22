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

  Scenario: Professor altera avaliação já existente
    Given que "Ana Costa" tem o conceito "MPA" na meta "Testes"
    When o professor altera o conceito de "Ana Costa" na meta "Testes" para "MA"
    Then a tabela deve mostrar "MA" para "Ana Costa" na meta "Testes"
    And deve haver uma notificação pendente de email para "Ana Costa"

  Scenario: Tabela exibe todos os alunos e metas da turma
    When eu acesso a tabela de avaliações da turma "Engenharia de Software 2024/1"
    Then a tabela deve ter 2 linhas de alunos
    And a tabela deve ter as colunas "Requisitos", "Testes" e "Implementação"

  Scenario: Aluno sem avaliação exibe célula vazia
    When eu acesso a tabela de avaliações da turma
    Then a célula de "Bruno Neves" na meta "Implementação" deve estar vazia

  Scenario: Avaliações de turmas diferentes são independentes
    Given que existe também a turma "Algoritmos 2024/1" com "Ana Costa" matriculada
    And que "Ana Costa" tem "MA" em "Requisitos" na turma "Engenharia de Software 2024/1"
    When o professor atribui "MANA" para "Ana Costa" em "Requisitos" na turma "Algoritmos 2024/1"
    Then a avaliação de "Ana Costa" em "Requisitos" na turma "Engenharia de Software 2024/1" deve continuar "MA"
    And a avaliação de "Ana Costa" em "Requisitos" na turma "Algoritmos 2024/1" deve ser "MANA"
