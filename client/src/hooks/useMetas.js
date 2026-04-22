import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { metasAPI } from '../api/metas';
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
        mutationFn: (dados) => metasAPI.criar(dados),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['metas'] });
        },
    });
};
export const useEditarMeta = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, dados }) => metasAPI.editar(id, dados),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['metas'] });
        },
    });
};
export const useRemoverMeta = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id) => metasAPI.remover(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['metas'] });
        },
    });
};
