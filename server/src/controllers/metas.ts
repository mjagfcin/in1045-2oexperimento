import { Request, Response } from 'express';
import { z } from 'zod';
import { Meta } from '../models';
import { metaSchema, idSchema } from '../validators/meta';

// Listar metas_
export const listarMetas = async (_req: Request, res: Response) => {
  try {
    const metas = await Meta.find().sort({ ordem: 1 });
    res.json(metas);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao listar metas', code: 'LISTAR_METAS_ERRO' });
  }
};

// Criar meta
export const criarMeta = async (req: Request, res: Response) => {
  try {
    const data = metaSchema.parse(req.body);
    const meta = new Meta(data);
    await meta.save();
    res.status(201).json(meta);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Dados inválidos', code: 'VALIDACAO_ERRO', errors: error.errors });
    }
    res.status(500).json({ message: 'Erro ao criar meta', code: 'CRIAR_META_ERRO' });
  }
};

// Editar meta
export const editarMeta = async (req: Request, res: Response) => {
  try {
    const { id } = idSchema.parse(req.params);
    const data = metaSchema.parse(req.body);
    const meta = await Meta.findByIdAndUpdate(id, data, { new: true });
    if (!meta) {
      return res.status(404).json({ message: 'Meta não encontrada', code: 'META_NAO_ENCONTRADA' });
    }
    res.json(meta);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Dados inválidos', code: 'VALIDACAO_ERRO', errors: error.errors });
    }
    res.status(500).json({ message: 'Erro ao editar meta', code: 'EDITAR_META_ERRO' });
  }
};

// Remover meta
export const removerMeta = async (req: Request, res: Response) => {
  try {
    const { id } = idSchema.parse(req.params);
    const meta = await Meta.findByIdAndDelete(id);
    if (!meta) {
      return res.status(404).json({ message: 'Meta não encontrada', code: 'META_NAO_ENCONTRADA' });
    }
    res.json({ message: 'Meta removida' });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'ID inválido', code: 'VALIDACAO_ERRO', errors: (error as z.ZodError).errors });
    }
    res.status(500).json({ message: 'Erro ao remover meta', code: 'REMOVER_META_ERRO' });
  }
};

// Limpar todas as metas (para testes)
export const limparMetas = async (_req: Request, res: Response) => {
  try {
    await Meta.deleteMany({});
    res.json({ message: 'Todas as metas removidas' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao limpar metas', code: 'LIMPAR_METAS_ERRO' });
  }
};