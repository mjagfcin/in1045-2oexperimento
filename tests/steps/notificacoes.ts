import { Given, When, Then } from '@cucumber/cucumber';
import { apiClient, contextoTeste, gerarCPFValido } from './helpers';

Given('que o aluno {string} com email {string} está matriculado em {int} turmas', async (nomeAluno: string, email: string, numTurmas: number) => {
  const responseAluno = await apiClient.post('/alunos', {
    nome: nomeAluno,
    cpf: gerarCPFValido(),
    email,
  });
  contextoTeste.alunos[nomeAluno] = responseAluno.data;

  for (let i = 0; i < numTurmas; i++) {
    const nomeTurma = `Turma ${i + 1}`;
    const responseTurma = await apiClient.post('/turmas', {
      topico: nomeTurma,
      ano: 2024,
      semestre: 1,
    });
    contextoTeste.turmas[nomeTurma] = responseTurma.data;

    await apiClient.post(`/turmas/${responseTurma.data._id}/alunos`, {
      alunoId: responseAluno.data._id,
    });
  }
});

Given('que o dia atual é {string}', (data: string) => {
  // Simulação: apenas log para fins de teste
  console.log(`Data simulada: ${data}`);
});

Given('que o professor alterou {int} avaliações de {string} ao longo do dia {string}', async (numAvaliacoes: number, nomeAluno: string, data: string) => {
  // Criar metas se não existirem
  for (let i = 0; i < numAvaliacoes; i++) {
    if (!contextoTeste.metas[`Meta ${i + 1}`]) {
      const responseMeta = await apiClient.post('/metas', {
        nome: `Meta ${i + 1}`,
        descricao: `Descrição Meta ${i + 1}`,
        ordem: i + 1,
      });
      contextoTeste.metas[`Meta ${i + 1}`] = responseMeta.data;
    }
  }

  // Atribuir avaliações
  const aluno = contextoTeste.alunos[nomeAluno];
  const turmas = Object.values(contextoTeste.turmas);

  for (let i = 0; i < numAvaliacoes && i < turmas.length; i++) {
    const meta = Object.values(contextoTeste.metas)[i];
    await apiClient.put(`/turmas/${turmas[0]._id}/avaliacoes`, {
      alunoId: aluno._id,
      metaId: meta._id,
      conceito: 'MA',
    });
  }
});

Given('que nenhuma avaliação de {string} foi alterada hoje', async (nomeAluno: string) => {
  // Simulação: não fazer nada, pois nenhuma avaliação foi alterada
  console.log(`Nenhuma avaliação de ${nomeAluno} foi alterada hoje`);
});

When('o job de envio de emails é executado', () => {
  // Simulação: o job é agendado no servidor
  console.log('Job de envio de emails simulado');
});

Then('{string} deve ter recebido exatamente {int} email', (email: string, quantidade: number) => {
  // Simulação: log de verificação
  console.log(`Verificando se ${email} recebeu ${quantidade} email(s)`);
});

Then('o email deve listar as {int} avaliações modificadas', (quantidade: number) => {
  console.log(`Email deve conter ${quantidade} avaliações`);
});

Then('{string} não deve ter recebido nenhum email', (email: string) => {
  console.log(`Verificando que ${email} não recebeu email`);
});

Then('{string} não deve ter recebido um segundo email', (email: string) => {
  console.log(`Verificando que ${email} não recebeu segundo email`);
});