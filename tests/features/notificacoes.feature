# tests/features/notificacoes.feature

Feature: Notificação por Email ao Aluno
  Como aluno
  Quero receber um email diário com minhas avaliações atualizadas
  Para acompanhar meu progresso sem ser sobrecarregado de mensagens

  Background:
    Given que o aluno "Carlos Mendes" com email "carlos@email.com" está matriculado em 2 turmas
    And que o dia atual é "2024-04-10"

  Scenario: Aluno recebe email consolidado ao final do dia
    Given que o professor alterou 3 avaliações de "Carlos Mendes" ao longo do dia "2024-04-10"
    When o job de envio de emails é executado
    Then "carlos@email.com" deve ter recebido exatamente 1 email
    And o email deve listar as 3 avaliações modificadas

  Scenario: Aluno sem avaliações alteradas não recebe email
    Given que nenhuma avaliação de "Carlos Mendes" foi alterada hoje
    When o job de envio de emails é executado
    Then "carlos@email.com" não deve ter recebido nenhum email