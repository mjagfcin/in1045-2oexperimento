import api from './client';

export interface Avaliacao {
  alunoId: string;
  metaId: string;
  conceito: 'MANA' | 'MPA' | 'MA' | null;
}

export interface Turma {
  _id?: string;
  topico: string;
  ano: number;
  semestre: number;
  alunos: (string | { _id: string; nome: string; cpf: string })[]; // Pode ser IDs ou objetos populados
  avaliacoes: Avaliacao[];
  criadoEm?: Date;
  atualizadoEm?: Date;
}

export const turmasAPI = {
  listar: () => api.get<Turma[]>('/turmas'),
  criar: (dados: Turma) => api.post<Turma>('/turmas', dados),
  editar: (id: string, dados: Turma) => api.put<Turma>(`/turmas/${id}`, dados),
  remover: (id: string) => api.delete(`/turmas/${id}`),
  matricularAluno: (id: string, alunoId: string) => api.post(`/turmas/${id}/alunos`, { alunoId }),
  desmatricularAluno: (id: string, alunoId: string) => api.delete(`/turmas/${id}/alunos/${alunoId}`),
  obterAvaliacoes: (id: string) => api.get<Avaliacao[]>(`/turmas/${id}/avaliacoes`),
  salvarAvaliacao: (id: string, avaliacao: Avaliacao) => api.put(`/turmas/${id}/avaliacoes`, avaliacao),
};