import api from './client';

export interface Meta {
  _id?: string;
  nome: string;
  descricao: string;
  ordem: number;
  criadoEm?: Date;
  atualizadoEm?: Date;
}

export const metasAPI = {
  listar: () => api.get<Meta[]>('/metas'),
  criar: (dados: Meta) => api.post<Meta>('/metas', dados),
  editar: (id: string, dados: Meta) => api.put<Meta>(`/metas/${id}`, dados),
  remover: (id: string) => api.delete(`/metas/${id}`),
};