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

  Scenario: Aluno não recebe email duplicado no mesmo dia
    Given que o professor alterou uma avaliação de "Carlos Mendes" às 9h
    And que o professor alterou outra avaliação de "Carlos Mendes" às 15h
    When o job de envio de emails é executado
    Then "carlos@email.com" deve ter recebido exatamente 1 email com 2 avaliações listadas

  Scenario: Email consolida avaliações de múltiplas turmas
    Given que "Carlos Mendes" teve avaliações alteradas em ambas as turmas no mesmo dia
    When o job de envio de emails é executado
    Then o email deve conter avaliações das 2 turmas distintas

  Scenario: Aluno sem avaliações alteradas não recebe email
    Given que nenhuma avaliação de "Carlos Mendes" foi alterada hoje
    When o job de envio de emails é executado
    Then "carlos@email.com" não deve ter recebido nenhum email

  Scenario: Email não é reenviado no dia seguinte
    Given que o job já foi executado para o dia "2024-04-10" e enviou o email
    When o job é executado novamente no dia "2024-04-10"
    Then "carlos@email.com" não deve ter recebido um segundo email
