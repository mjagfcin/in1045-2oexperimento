import { Request, Response } from 'express';
import { z } from 'zod';
import { Aluno } from '../models';
import { alunoSchema, idSchema } from '../validators/aluno';

// Listar alunos_
export const listarAlunos = async (_req: Request, res: Response) => {
  try {
    const alunos = await Aluno.find();
    res.json(alunos);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao listar alunos', code: 'LISTAR_ALUNOS_ERRO' });
  }
};

// Criar aluno
export const criarAluno = async (req: Request, res: Response) => {
  try {
    const data = alunoSchema.parse(req.body);
    const alunoExistente = await Aluno.findOne({ $or: [{ cpf: data.cpf }, { email: data.email }] });
    if (alunoExistente) {
      return res.status(400).json({ message: 'CPF ou email já cadastrado', code: 'ALUNO_JA_EXISTE' });
    }
    const aluno = new Aluno(data);
    await aluno.save();
    res.status(201).json(aluno);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Dados inválidos', code: 'VALIDACAO_ERRO', errors: error.errors });
    }
    res.status(500).json({ message: 'Erro ao criar aluno', code: 'CRIAR_ALUNO_ERRO' });
  }
};

// Editar aluno
export const editarAluno = async (req: Request, res: Response) => {
  try {
    const { id } = idSchema.parse(req.params);
    const data = alunoSchema.parse(req.body);
    const alunoExistente = await Aluno.findOne({ $or: [{ cpf: data.cpf }, { email: data.email }], _id: { $ne: id } });
    if (alunoExistente) {
      return res.status(400).json({ message: 'CPF ou email já cadastrado', code: 'ALUNO_JA_EXISTE' });
    }
    const aluno = await Aluno.findByIdAndUpdate(id, data, { new: true });
    if (!aluno) {
      return res.status(404).json({ message: 'Aluno não encontrado', code: 'ALUNO_NAO_ENCONTRADO' });
    }
    res.json(aluno);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Dados inválidos', code: 'VALIDACAO_ERRO', errors: error.errors });
    }
    res.status(500).json({ message: 'Erro ao editar aluno', code: 'EDITAR_ALUNO_ERRO' });
  }
};

// Remover aluno
export const removerAluno = async (req: Request, res: Response) => {
  try {
    const { id } = idSchema.parse(req.params);
    const { force } = req.query;
    // Verificar se aluno está matriculado em turmas
    const Turma = (await import('../models')).Turma;
    const turmasComAluno = await Turma.find({ alunos: id });
    if (turmasComAluno.length > 0 && force !== 'true') {
      return res.status(400).json({ message: 'Aluno matriculado em turmas. Use force=true para remover', code: 'ALUNO_MATRICULADO' });
    }
    // Remover de turmas se force=true
    if (force === 'true') {
      await Turma.updateMany({ alunos: id }, { $pull: { alunos: id } });
    }
    const aluno = await Aluno.findByIdAndDelete(id);
    if (!aluno) {
      return res.status(404).json({ message: 'Aluno não encontrado', code: 'ALUNO_NAO_ENCONTRADO' });
    }
    res.json({ message: 'Aluno removido' });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'ID inválido', code: 'VALIDACAO_ERRO', errors: (error as z.ZodError).errors });
    }
    res.status(500).json({ message: 'Erro ao remover aluno', code: 'REMOVER_ALUNO_ERRO' });
  }
};

// Limpar todos os alunos (para testes)
export const limparAlunos = async (_req: Request, res: Response) => {
  try {
    await Aluno.deleteMany({});
    res.json({ message: 'Todos os alunos removidos' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao limpar alunos', code: 'LIMPAR_ALUNOS_ERRO' });
  }
};