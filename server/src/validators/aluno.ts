import { z } from 'zod';

// Schema para criar/editar aluno
export const alunoSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório'),
  cpf: z.string().regex(/^\d{11}$/, 'CPF deve ter 11 dígitos'),
  email: z.string().email('Email inválido'),
});

// Schema para parâmetros de rota (ID)
export const idSchema = z.object({
  id: z.string().regex(/^[a-f\d]{24}$/i, 'ID inválido'),
});