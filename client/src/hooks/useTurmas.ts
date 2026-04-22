import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { turmasAPI, Turma } from '../api/turmas';

export const useTurmas = () => {
  return useQuery({
    queryKey: ['turmas'],
    queryFn: async () => {
      const response = await turmasAPI.listar();
      return response.data;
    },
  });
};

export const useCriarTurma = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dados: Turma) => turmasAPI.criar(dados),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['turmas'] });
    },
  });
};

export const useEditarTurma = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, dados }: { id: string; dados: Turma }) =>
      turmasAPI.editar(id, dados),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['turmas'] });
    },
  });
};

export const useRemoverTurma = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => turmasAPI.remover(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['turmas'] });
    },
  });
};

export const useMatricularAluno = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ turmaId, alunoId }: { turmaId: string; alunoId: string }) =>
      turmasAPI.matricularAluno(turmaId, alunoId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['turmas'] });
    },
  });
};

export const useDesmatricularAluno = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ turmaId, alunoId }: { turmaId: string; alunoId: string }) =>
      turmasAPI.desmatricularAluno(turmaId, alunoId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['turmas'] });
    },
  });
};