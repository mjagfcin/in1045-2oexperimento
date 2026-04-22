import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { metasAPI, Meta } from '../api/metas';

export const useMetas = () => {
  return useQuery({
    queryKey: ['metas'],
    queryFn: async () => {
      const response = await metasAPI.listar();
      return response.data;
    },
  });
};

export const useCriarMeta = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dados: Meta) => metasAPI.criar(dados),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['metas'] });
    },
  });
};

export const useEditarMeta = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, dados }: { id: string; dados: Meta }) =>
      metasAPI.editar(id, dados),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['metas'] });
    },
  });
};

export const useRemoverMeta = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => metasAPI.remover(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['metas'] });
    },
  });
};