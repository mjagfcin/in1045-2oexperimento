import { z } from 'zod';

// Schema para criar/editar turma
export const turmaSchema = z.object({
  topico: z.string().min(1, 'Tópico é obrigatório'),
  ano: z.number().int().positive('Ano deve ser positivo'),
  semestre: z.number().int().min(1).max(2, 'Semestre deve ser 1 ou 2'),
});

// Schema para parâmetros de rota (ID)
export const idSchema = z.object({
  id: z.string().regex(/^[a-f\d]{24}$/i, 'ID inválido'),
});

// Schema para matricular aluno
export const matriculaSchema = z.object({
  alunoId: z.string().regex(/^[a-f\d]{24}$/i, 'ID do aluno inválido'),
});

// Schema para avaliação
export const avaliacaoSchema = z.object({
  alunoId: z.string().regex(/^[a-f\d]{24}$/i, 'ID do aluno inválido'),
  metaId: z.string().regex(/^[a-f\d]{24}$/i, 'ID da meta inválido'),
  conceito: z.enum(['MANA', 'MPA', 'MA']).nullable(),
});