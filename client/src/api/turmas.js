import api from './client';
export const turmasAPI = {
    listar: () => api.get('/turmas'),
    criar: (dados) => api.post('/turmas', dados),
    editar: (id, dados) => api.put(`/turmas/${id}`, dados),
    remover: (id) => api.delete(`/turmas/${id}`),
    matricularAluno: (id, alunoId) => api.post(`/turmas/${id}/alunos`, { alunoId }),
    desmatricularAluno: (id, alunoId) => api.delete(`/turmas/${id}/alunos/${alunoId}`),
    obterAvaliacoes: (id) => api.get(`/turmas/${id}/avaliacoes`),
    salvarAvaliacao: (id, avaliacao) => api.put(`/turmas/${id}/avaliacoes`, avaliacao),
};
