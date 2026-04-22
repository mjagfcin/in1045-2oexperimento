import api from './client';
export const alunosAPI = {
    listar: () => api.get('/alunos'),
    criar: (dados) => api.post('/alunos', dados),
    editar: (id, dados) => api.put(`/alunos/${id}`, dados),
    remover: (id, force) => api.delete(`/alunos/${id}?force=${force ? 'true' : 'false'}`),
};
