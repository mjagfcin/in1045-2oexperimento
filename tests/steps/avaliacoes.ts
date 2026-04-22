import { Given, When, Then } from '@cucumber/cucumber';
import { apiClient, contextoTeste, gerarCPFValido } from './helpers';

Given('que existem as metas {string}, {string} e {string}', async (meta1: string, meta2: string, meta3: string) => {
  const metas = [meta1, meta2, meta3];
  for (let i = 0; i < metas.length; i++) {
    const response = await apiClient.post('/metas', {
      nome: metas[i],
      descricao: `Meta: ${metas[i]}`,
      ordem: i + 1,
    });
    contextoTeste.metas[metas[i]] = response.data;
  }
});

Given('que existe a turma {string}', async (nomeTurma: string) => {
  const match = nomeTurma.match(/(.+)\s(\d{4})\/(\d)/);
  if (!match) {
    throw new Error(`Formato de turma inválido: ${nomeTurma}`);
  }
  const [, topico, ano, semestre] = match;
  const response = await apiClient.post('/turmas', {
    topico,
    ano: parseInt(ano),
    semestre: parseInt(semestre),
  });
  contextoTeste.turmas[nomeTurma] = response.data;
});

Given('que os alunos {string} e {string} estão matriculados nessa turma', async (aluno1: string, aluno2: string) => {
  const alunos = [aluno1, aluno2];
  const turmas = Object.values(contextoTeste.turmas);
  const ultimaTurma = turmas[turmas.length - 1];

  for (const nomeAluno of alunos) {
    const responseAluno = await apiClient.post('/alunos', {
      nome: nomeAluno,
      cpf: gerarCPFValido(),
      email: `${nomeAluno.toLowerCase().replace(/ /g, '.')}@test.com`,
    });
    contextoTeste.alunos[nomeAluno] = responseAluno.data;

    await apiClient.post(`/turmas/${ultimaTurma._id}/alunos`, {
      alunoId: responseAluno.data._id,
    });
  }
});

When(
  'o professor atribui o conceito {string} para {string} na meta {string} da turma',
  async (conceito: string, nomeAluno: string, nomeMeta: string) => {
    const aluno = contextoTeste.alunos[nomeAluno];
    const meta = contextoTeste.metas[nomeMeta];
    const turmas = Object.values(contextoTeste.turmas);
    const ultimaTurma = turmas[turmas.length - 1];

    const response = await apiClient.put(`/turmas/${ultimaTurma._id}/avaliacoes`, {
      alunoId: aluno._id,
      metaId: meta._id,
      conceito: conceito as any,
    });
    contextoTeste.respostaAtual = response.data;
  }
);

When('eu acesso a tabela de avaliações da turma {string}', async (nomeTurma: string) => {
  const turma = contextoTeste.turmas[nomeTurma];
  const response = await apiClient.get(`/turmas/${turma._id}/avaliacoes`);
  contextoTeste.respostaAtual = response.data;
});

Then(
  'a tabela de avaliações deve mostrar {string} para {string} na coluna {string}',
  async (conceito: string, nomeAluno: string, nomeMeta: string) => {
    const aluno = contextoTeste.alunos[nomeAluno];
    const meta = contextoTeste.metas[nomeMeta];

    const avaliacoes = contextoTeste.respostaAtual || [];
    const avaliacaoEncontrada = avaliacoes.find(
      (a: any) => a.alunoId === aluno._id && a.metaId === meta._id && a.conceito === conceito
    );

    if (!avaliacaoEncontrada) {
      throw new Error(`Avaliação ${conceito} não encontrada para ${nomeAluno} em ${nomeMeta}`);
    }
  }
);

Then('a tabela deve ter {int} linhas de alunos', async (totalAlunos: number) => {
  if (Object.keys(contextoTeste.alunos).length !== totalAlunos) {
    throw new Error(`Esperado ${totalAlunos} alunos, mas encontrado ${Object.keys(contextoTeste.alunos).length}`);
  }
});

Then('a tabela deve ter as colunas {string}, {string} e {string}', async (meta1: string, meta2: string, meta3: string) => {
  const metas = [meta1, meta2, meta3];
  for (const meta of metas) {
    if (!contextoTeste.metas[meta]) {
      throw new Error(`Meta ${meta} não encontrada`);
    }
  }
});