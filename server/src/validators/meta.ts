import { z } from 'zod';

// Schema para criar/editar meta
export const metaSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório'),
  descricao: z.string().min(1, 'Descrição é obrigatória'),
  ordem: z.number().int().positive('Ordem deve ser positiva'),
});

// Schema para parâmetros de rota (ID)
export const idSchema = z.object({
  id: z.string().regex(/^[a-f\d]{24}$/i, 'ID inválido'),
});