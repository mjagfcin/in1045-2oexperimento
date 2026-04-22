import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface TestContext {
  alunos: Record<string, any>;
  turmas: Record<string, any>;
  metas: Record<string, any>;
  respostaAtual: any;
  erroAtual: any;
  alunosNaTurma: string[];
}

export const contextoTeste: TestContext = {
  alunos: {},
  turmas: {},
  metas: {},
  respostaAtual: null,
  erroAtual: null,
  alunosNaTurma: [],
};

export const limparBanco = async () => {
  try {
    // Limpar alunos
    await apiClient.delete('/alunos?force=true');
  } catch (e) {
    // Ignorar erros
  }

  try {
    // Limpar turmas
    await apiClient.delete('/turmas');
  } catch (e) {
    // Ignorar erros
  }

  try {
    // Limpar metas
    await apiClient.delete('/metas');
  } catch (e) {
    // Ignorar erros
  }

  // Limpar contexto
  contextoTeste.alunos = {};
  contextoTeste.turmas = {};
  contextoTeste.metas = {};
  contextoTeste.respostaAtual = null;
  contextoTeste.erroAtual = null;
  contextoTeste.alunosNaTurma = [];
};

// Função para gerar CPF válido
export const gerarCPFValido = (): string => {
  // Gera 9 dígitos aleatórios
  const cpf = Array.from({ length: 9 }, () => Math.floor(Math.random() * 10));

  // Calcula primeiro dígito verificador
  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += cpf[i] * (10 - i);
  }
  let resto = soma % 11;
  const digito1 = resto < 2 ? 0 : 11 - resto;

  // Calcula segundo dígito verificador
  soma = 0;
  for (let i = 0; i < 10; i++) {
    const peso = i === 9 ? digito1 : cpf[i];
    soma += peso * (11 - i);
  }
  resto = soma % 11;
  const digito2 = resto < 2 ? 0 : 11 - resto;

  return cpf.join('') + digito1 + digito2;
};