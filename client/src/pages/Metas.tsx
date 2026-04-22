import { useMetas, useCriarMeta, useEditarMeta, useRemoverMeta } from '../hooks/useMetas';
import { Meta } from '../api/metas';
import { useState } from 'react';

const Metas = () => {
  const { data: metas, isLoading, error } = useMetas();
  const { mutate: criar } = useCriarMeta();
  const { mutate: editar } = useEditarMeta();
  const { mutate: remover } = useRemoverMeta();
  const [editando, setEditando] = useState<Meta | null>(null);
  const [formData, setFormData] = useState<Meta>({
    nome: '',
    descricao: '',
    ordem: 1,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editando?._id) {
      editar({ id: editando._id, dados: formData });
    } else {
      criar(formData);
    }
    setFormData({ nome: '', descricao: '', ordem: 1 });
    setEditando(null);
  };

  const handleEditar = (meta: Meta) => {
    setEditando(meta);
    setFormData(meta);
  };

  if (isLoading) return <div className="text-center py-4">Carregando...</div>;
  if (error) return <div className="text-center py-4 text-red-600">Erro ao carregar metas</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Gerenciar Metas</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">{editando ? 'Editar Meta' : 'Nova Meta'}</h2>
        <div className="grid grid-cols-1 gap-4">
          <input
            type="text"
            placeholder="Nome da Meta"
            value={formData.nome}
            onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
            required
            className="border rounded px-3 py-2"
          />
          <textarea
            placeholder="Descrição"
            value={formData.descricao}
            onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
            required
            className="border rounded px-3 py-2"
          />
          <input
            type="number"
            placeholder="Ordem"
            value={formData.ordem}
            onChange={(e) => setFormData({ ...formData, ordem: parseInt(e.target.value) })}
            required
            className="border rounded px-3 py-2"
          />
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            {editando ? 'Atualizar' : 'Criar'}
          </button>
          {editando && (
            <button
              type="button"
              onClick={() => {
                setEditando(null);
                setFormData({ nome: '', descricao: '', ordem: 1 });
              }}
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium">Nome</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Descrição</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Ordem</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {metas?.map((meta) => (
              <tr key={meta._id}>
                <td className="px-6 py-4 font-medium">{meta.nome}</td>
                <td className="px-6 py-4">{meta.descricao}</td>
                <td className="px-6 py-4">{meta.ordem}</td>
                <td className="px-6 py-4 space-x-2">
                  <button
                    onClick={() => handleEditar(meta)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => remover(meta._id!)}
                    className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                  >
                    Remover
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Metas;