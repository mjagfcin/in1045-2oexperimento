import { Request, Response } from 'express';
import { z } from 'zod';
import { Turma, Aluno, Notificacao } from '../models';
import { turmaSchema, idSchema, matriculaSchema, avaliacaoSchema } from '../validators/turma';

// Listar turmas_
export const listarTurmas = async (_req: Request, res: Response) => {
  try {
    const turmas = await Turma.find().populate('alunos', 'nome cpf');
    res.json(turmas);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao listar turmas', code: 'LISTAR_TURMAS_ERRO' });
  }
};

// Criar turma
export const criarTurma = async (req: Request, res: Response) => {
  try {
    const data = turmaSchema.parse(req.body);
    const turma = new Turma({ ...data, alunos: [], avaliacoes: [] });
    await turma.save();
    res.status(201).json(turma);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Dados inválidos', code: 'VALIDACAO_ERRO', errors: error.errors });
    }
    res.status(500).json({ message: 'Erro ao criar turma', code: 'CRIAR_TURMA_ERRO' });
  }
};

// Editar turma
export const editarTurma = async (req: Request, res: Response) => {
  try {
    const { id } = idSchema.parse(req.params);
    const data = turmaSchema.parse(req.body);
    const turma = await Turma.findByIdAndUpdate(id, data, { new: true });
    if (!turma) {
      return res.status(404).json({ message: 'Turma não encontrada', code: 'TURMA_NAO_ENCONTRADA' });
    }
    res.json(turma);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Dados inválidos', code: 'VALIDACAO_ERRO', errors: error.errors });
    }
    res.status(500).json({ message: 'Erro ao editar turma', code: 'EDITAR_TURMA_ERRO' });
  }
};

// Remover turma
export const removerTurma = async (req: Request, res: Response) => {
  try {
    const { id } = idSchema.parse(req.params);
    const turma = await Turma.findByIdAndDelete(id);
    if (!turma) {
      return res.status(404).json({ message: 'Turma não encontrada', code: 'TURMA_NAO_ENCONTRADA' });
    }
    res.json({ message: 'Turma removida' });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'ID inválido', code: 'VALIDACAO_ERRO', errors: error.errors });
    }
    res.status(500).json({ message: 'Erro ao remover turma', code: 'REMOVER_TURMA_ERRO' });
  }
};

// Matricular aluno
export const matricularAluno = async (req: Request, res: Response) => {
  try {
    const { id } = idSchema.parse(req.params);
    const { alunoId } = matriculaSchema.parse(req.body);
    const turma = await Turma.findById(id);
    if (!turma) {
      return res.status(404).json({ message: 'Turma não encontrada', code: 'TURMA_NAO_ENCONTRADA' });
    }
    const aluno = await Aluno.findById(alunoId);
    if (!aluno) {
      return res.status(404).json({ message: 'Aluno não encontrado', code: 'ALUNO_NAO_ENCONTRADO' });
    }
    if (turma.alunos.includes(alunoId as any)) {
      return res.status(400).json({ message: 'Aluno já matriculado', code: 'ALUNO_JA_MATRICULADO' });
    }
    turma.alunos.push(alunoId as any);
    await turma.save();
    const turmaPopulada = await Turma.findById(id).populate('alunos', 'nome cpf');
    res.json(turmaPopulada);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Dados inválidos', code: 'VALIDACAO_ERRO', errors: error.errors });
    }
    res.status(500).json({ message: 'Erro ao matricular aluno', code: 'MATRICULAR_ALUNO_ERRO' });
  }
};

// Desmatricular aluno
export const desmatricularAluno = async (req: Request, res: Response) => {
  try {
    const { id, alunoId } = req.params;
    idSchema.parse({ id });
    matriculaSchema.parse({ alunoId });
    const turma = await Turma.findById(id);
    if (!turma) {
      return res.status(404).json({ message: 'Turma não encontrada', code: 'TURMA_NAO_ENCONTRADA' });
    }
    turma.alunos = turma.alunos.filter(a => a.toString() !== alunoId);
    await turma.save();
    const turmaPopulada = await Turma.findById(id).populate('alunos', 'nome cpf');
    res.json(turmaPopulada);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'IDs inválidos', code: 'VALIDACAO_ERRO', errors: (error as z.ZodError).errors });
    }
    res.status(500).json({ message: 'Erro ao desmatricular aluno', code: 'DESMATRICULAR_ALUNO_ERRO' });
  }
};

// Obter avaliações da turma
export const obterAvaliacoes = async (req: Request, res: Response) => {
  try {
    const { id } = idSchema.parse(req.params);
    const turma = await Turma.findById(id).populate('alunos', 'nome cpf').populate('avaliacoes.alunoId', 'nome cpf').populate('avaliacoes.metaId', 'nome');
    if (!turma) {
      return res.status(404).json({ message: 'Turma não encontrada', code: 'TURMA_NAO_ENCONTRADA' });
    }
    res.json(turma.avaliacoes);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'ID inválido', code: 'VALIDACAO_ERRO', errors: error.errors });
    }
    res.status(500).json({ message: 'Erro ao obter avaliações', code: 'OBTER_AVALIACOES_ERRO' });
  }
};

// Salvar avaliação
export const salvarAvaliacao = async (req: Request, res: Response) => {
  try {
    const { id } = idSchema.parse(req.params);
    const { alunoId, metaId, conceito } = avaliacaoSchema.parse(req.body);
    const turma = await Turma.findById(id);
    if (!turma) {
      return res.status(404).json({ message: 'Turma não encontrada', code: 'TURMA_NAO_ENCONTRADA' });
    }
    // Verificar se aluno está matriculado
    if (!turma.alunos.includes(alunoId as any)) {
      return res.status(400).json({ message: 'Aluno não matriculado na turma', code: 'ALUNO_NAO_MATRICULADO' });
    }
    // Encontrar ou criar avaliação
    let avaliacao = turma.avaliacoes.find(a => a.alunoId.toString() === alunoId && a.metaId.toString() === metaId);
    if (avaliacao) {
      avaliacao.conceito = conceito;
    } else {
      turma.avaliacoes.push({ alunoId: alunoId as any, metaId: metaId as any, conceito });
    }
    await turma.save();
    // Enfileirar notificação
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    let notificacao = await Notificacao.findOne({ alunoId, data: hoje });
    if (!notificacao) {
      notificacao = new Notificacao({ alunoId, data: hoje, avaliacoesPendentes: [] });
    }
    notificacao.avaliacoesPendentes.push(`${metaId}-${conceito}`);
    await notificacao.save();
    res.json(turma.avaliacoes);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Dados inválidos', code: 'VALIDACAO_ERRO', errors: error.errors });
    }
    res.status(500).json({ message: 'Erro ao salvar avaliação', code: 'SALVAR_AVALIACAO_ERRO' });
  }
};

// Limpar todas as turmas (para testes)
export const limparTurmas = async (_req: Request, res: Response) => {
  try {
    await Turma.deleteMany({});
    res.json({ message: 'Todas as turmas removidas' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao limpar turmas', code: 'LIMPAR_TURMAS_ERRO' });
  }
};