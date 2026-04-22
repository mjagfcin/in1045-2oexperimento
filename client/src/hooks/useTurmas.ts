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
    onSuccess: (turmaAtualizada) => {
      // Atualizar diretamente o cache com a turma retornada
      queryClient.setQueryData(['turmas'], (oldData: any) => {
        if (!oldData) return [turmaAtualizada];
        const existingIndex = oldData.findIndex((t: any) => t._id === turmaAtualizada._id);
        if (existingIndex >= 0) {
          // Substituir a turma existente
          const newData = [...oldData];
          newData[existingIndex] = turmaAtualizada;
          return newData;
        } else {
          // Adicionar nova turma (caso não exista)
          return [...oldData, turmaAtualizada];
        }
      });
    },
  });
};

export const useDesmatricularAluno = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ turmaId, alunoId }: { turmaId: string; alunoId: string }) =>
      turmasAPI.desmatricularAluno(turmaId, alunoId),
    onSuccess: (turmaAtualizada) => {
      // Atualizar diretamente o cache com a turma retornada
      queryClient.setQueryData(['turmas'], (oldData: any) => {
        if (!oldData) return [turmaAtualizada];
        const existingIndex = oldData.findIndex((t: any) => t._id === turmaAtualizada._id);
        if (existingIndex >= 0) {
          // Substituir a turma existente
          const newData = [...oldData];
          newData[existingIndex] = turmaAtualizada;
          return newData;
        } else {
          // Adicionar nova turma (caso não exista)
          return [...oldData, turmaAtualizada];
        }
      });
    },
  });
};