# tests/features/alunos.feature

Feature: Gerenciamento de Alunos
  Como professor
  Quero gerenciar o cadastro de alunos
  Para manter os dados dos estudantes atualizados

  Background:
    Given que o banco de dados está limpo

  Scenario: Cadastrar aluno com dados válidos
    When eu cadastro um aluno com nome "João Silva", CPF "123.456.789-09" e email "joao@email.com"
    Then o aluno "João Silva" deve aparecer na lista de alunos
    And o total de alunos deve ser 1

  Scenario: Tentar cadastrar aluno com CPF duplicado
    Given que existe um aluno com CPF "123.456.789-09"
    When eu tento cadastrar outro aluno com CPF "123.456.789-09"
    Then devo receber um erro de CPF duplicado
    And o total de alunos deve ser 1

  Scenario: Tentar cadastrar aluno com CPF inválido
    When eu tento cadastrar um aluno com CPF "111.111.111-11"
    Then devo receber um erro de CPF inválido