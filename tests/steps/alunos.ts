import { Given, When, Then, Before } from '@cucumber/cucumber';
import { apiClient, contextoTeste, limparBanco } from './helpers';

Before(async () => {
  await limparBanco();
});

Given('que o banco de dados está limpo', async () => {
  await limparBanco();
});

Given('que existe um aluno com CPF {string}', async (cpf: string) => {
  const nomeAluno = `Aluno com CPF ${cpf}`;
  const response = await apiClient.post('/alunos', {
    nome: nomeAluno,
    cpf: cpf.replace(/\./g, '').replace(/-/g, ''),
    email: `aluno+${cpf}@test.com`,
  });
  contextoTeste.alunos[cpf] = response.data;
});

When(
  'eu cadastro um aluno com nome {string}, CPF {string} e email {string}',
  async (nome: string, cpf: string, email: string) => {
    try {
      const response = await apiClient.post('/alunos', {
        nome,
        cpf: cpf.replace(/\./g, '').replace(/-/g, ''),
        email,
      });
      contextoTeste.respostaAtual = response.data;
      contextoTeste.alunos[nome] = response.data;
      contextoTeste.erroAtual = null;
    } catch (error: any) {
      contextoTeste.erroAtual = error.response?.data;
    }
  }
);

When('eu tento cadastrar outro aluno com CPF {string}', async (cpf: string) => {
  try {
    const response = await apiClient.post('/alunos', {
      nome: `Segundo Aluno`,
      cpf: cpf.replace(/\./g, '').replace(/-/g, ''),
      email: `segundo@test.com`,
    });
    contextoTeste.respostaAtual = response.data;
    contextoTeste.erroAtual = null;
  } catch (error: any) {
    contextoTeste.erroAtual = error.response?.data;
  }
});

When('eu tento cadastrar um aluno com CPF {string}', async (cpf: string) => {
  try {
    const response = await apiClient.post('/alunos', {
      nome: 'Teste',
      cpf: cpf.replace(/\./g, '').replace(/-/g, ''),
      email: 'teste@test.com',
    });
    contextoTeste.respostaAtual = response.data;
    contextoTeste.erroAtual = null;
  } catch (error: any) {
    contextoTeste.erroAtual = error.response?.data;
  }
});

Then('o aluno {string} deve aparecer na lista de alunos', async (nome: string) => {
  const response = await apiClient.get('/alunos');
  const alunoEncontrado = response.data.some((a: any) => a.nome === nome);
  if (!alunoEncontrado) {
    throw new Error(`Aluno ${nome} não encontrado na lista`);
  }
});

Then('o total de alunos deve ser {int}', async (total: number) => {
  const response = await apiClient.get('/alunos');
  if (response.data.length !== total) {
    throw new Error(`Esperado ${total} alunos, mas encontrado ${response.data.length}`);
  }
});

Then('devo receber um erro de CPF duplicado', () => {
  if (!contextoTeste.erroAtual || !contextoTeste.erroAtual.message.includes('já cadastrado')) {
    throw new Error('Erro de CPF duplicado não recebido');
  }
});

Then('devo receber um erro de CPF inválido', () => {
  if (!contextoTeste.erroAtual || contextoTeste.erroAtual.code !== 'VALIDACAO_ERRO' ||
      !contextoTeste.erroAtual.errors?.some((e: any) => e.message?.includes('CPF inválido'))) {
    throw new Error('Erro de CPF inválido não recebido');
  }
});
