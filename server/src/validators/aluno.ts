import { z } from 'zod';

// Função para validar CPF
function validarCPF(cpf: string): boolean {
  // Remove caracteres não numéricos
  cpf = cpf.replace(/[^\d]/g, '');

  // Verifica se tem 11 dígitos
  if (cpf.length !== 11) {
    return false;
  }

  // Verifica se todos os dígitos são iguais (CPF inválido)
  if (/^(\d)\1+$/.test(cpf)) {
    return false;
  }

  // Calcula primeiro dígito verificador
  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += parseInt(cpf.charAt(i)) * (10 - i);
  }
  let resto = soma % 11;
  let digito1 = resto < 2 ? 0 : 11 - resto;

  // Calcula segundo dígito verificador
  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += parseInt(cpf.charAt(i)) * (11 - i);
  }
  resto = soma % 11;
  let digito2 = resto < 2 ? 0 : 11 - resto;

  // Verifica se os dígitos calculados conferem
  return digito1 === parseInt(cpf.charAt(9)) && digito2 === parseInt(cpf.charAt(10));
}

// Schema para criar/editar aluno
export const alunoSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório'),
  cpf: z.string().refine((cpf) => validarCPF(cpf), 'CPF inválido'),
  email: z.string().email('Email inválido'),
});

// Schema para parâmetros de rota (ID)
export const idSchema = z.object({
  id: z.string().regex(/^[a-f\d]{24}$/i, 'ID inválido'),
});