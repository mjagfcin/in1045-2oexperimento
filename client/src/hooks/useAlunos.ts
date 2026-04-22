import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { alunosAPI, Aluno } from '../api/alunos';

export const useAlunos = () => {
  return useQuery({
    queryKey: ['alunos'],
    queryFn: async () => {
      const response = await alunosAPI.listar();
      return response.data;
    },
  });
};

export const useCriarAluno = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dados: Aluno) => alunosAPI.criar(dados),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['alunos'] });
    },
  });
};

export const useEditarAluno = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, dados }: { id: string; dados: Aluno }) =>
      alunosAPI.editar(id, dados),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['alunos'] });
    },
  });
};

export const useRemoverAluno = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, force }: { id: string; force?: boolean }) =>
      alunosAPI.remover(id, force),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['alunos'] });
    },
  });
};