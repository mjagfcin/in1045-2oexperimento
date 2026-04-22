import { useAlunos, useCriarAluno, useEditarAluno, useRemoverAluno } from '../hooks/useAlunos';
import { Aluno } from '../api/alunos';
import { useState } from 'react';

const Alunos = () => {
  const { data: alunos, isLoading, error } = useAlunos();
  const { mutate: criar } = useCriarAluno();
  const { mutate: editar } = useEditarAluno();
  const { mutate: remover } = useRemoverAluno();
  const [editando, setEditando] = useState<Aluno | null>(null);
  const [formData, setFormData] = useState<Aluno>({ nome: '', cpf: '', email: '' });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editando?._id) {
      editar({ id: editando._id, dados: formData });
    } else {
      criar(formData);
    }
    setFormData({ nome: '', cpf: '', email: '' });
    setEditando(null);
  };

  const handleEditar = (aluno: Aluno) => {
    setEditando(aluno);
    setFormData(aluno);
  };

  if (isLoading) return <div className="text-center py-4">Carregando...</div>;
  if (error) return <div className="text-center py-4 text-red-600">Erro ao carregar alunos</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Gerenciar Alunos</h1>
      
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">{editando ? 'Editar Aluno' : 'Novo Aluno'}</h2>
        <div className="grid grid-cols-1 gap-4">
          <input
            type="text"
            placeholder="Nome"
            value={formData.nome}
            onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
            required
            className="border rounded px-3 py-2"
          />
          <input
            type="text"
            placeholder="CPF (11 dígitos)"
            value={formData.cpf}
            onChange={(e) => setFormData({ ...formData, cpf: e.target.value })}
            required
            className="border rounded px-3 py-2"
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                setFormData({ nome: '', cpf: '', email: '' });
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
              <th className="px-6 py-3 text-left text-sm font-medium">CPF</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Email</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {alunos?.map((aluno) => (
              <tr key={aluno._id}>
                <td className="px-6 py-4">{aluno.nome}</td>
                <td className="px-6 py-4">{aluno.cpf}</td>
                <td className="px-6 py-4">{aluno.email}</td>
                <td className="px-6 py-4 space-x-2">
                  <button
                    onClick={() => handleEditar(aluno)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => remover({ id: aluno._id! })}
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

export default Alunos;