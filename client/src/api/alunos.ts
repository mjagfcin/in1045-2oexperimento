import api from './client';

export interface Aluno {
  _id?: string;
  nome: string;
  cpf: string;
  email: string;
  criadoEm?: Date;
  atualizadoEm?: Date;
}

export const alunosAPI = {
  listar: () => api.get<Aluno[]>('/alunos'),
  criar: (dados: Aluno) => api.post<Aluno>('/alunos', dados),
  editar: (id: string, dados: Aluno) => api.put<Aluno>(`/alunos/${id}`, dados),
  remover: (id: string, force?: boolean) => api.delete(`/alunos/${id}?force=${force ? 'true' : 'false'}`),
};