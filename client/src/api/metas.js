import api from './client';
export const metasAPI = {
    listar: () => api.get('/metas'),
    criar: (dados) => api.post('/metas', dados),
    editar: (id, dados) => api.put(`/metas/${id}`, dados),
    remover: (id) => api.delete(`/metas/${id}`),
};
