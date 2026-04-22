import { useTurmas, useCriarTurma, useEditarTurma, useRemoverTurma, useMatricularAluno, useDesmatricularAluno } from '../hooks/useTurmas';
import { useAlunos } from '../hooks/useAlunos';
import { Turma } from '../api/turmas';
import { useState } from 'react';

const Turmas = () => {
  const { data: turmas, isLoading: loadingTurmas } = useTurmas();
  const { data: alunos } = useAlunos();
  const { mutate: criar } = useCriarTurma();
  const { mutate: editar } = useEditarTurma();
  const { mutate: remover } = useRemoverTurma();
  const { mutate: matricular } = useMatricularAluno();
  const { mutate: desmatricular } = useDesmatricularAluno();

  const [editando, setEditando] = useState<Turma | null>(null);
  const [formData, setFormData] = useState<Turma>({
    topico: '',
    ano: new Date().getFullYear(),
    semestre: 1,
    alunos: [],
    avaliacoes: [],
  });
  const [selecionandoAluno, setSelecionandoAluno] = useState<string>('');
  const [turmaSelecionada, setTurmaSelecionada] = useState<string>('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editando?._id) {
      editar({ id: editando._id, dados: formData });
    } else {
      criar(formData);
    }
    setFormData({
      topico: '',
      ano: new Date().getFullYear(),
      semestre: 1,
      alunos: [],
      avaliacoes: [],
    });
    setEditando(null);
  };

  const handleEditar = (turma: Turma) => {
    setEditando(turma);
    setFormData(turma);
  };

  const handleMatricular = () => {
    if (turmaSelecionada && selecionandoAluno) {
      matricular({ turmaId: turmaSelecionada, alunoId: selecionandoAluno });
      setSelecionandoAluno('');
    }
  };

  const handleDesmatricular = (turmaId: string, alunoId: string) => {
    desmatricular({ turmaId, alunoId });
  };

  if (loadingTurmas) return <div className="text-center py-4">Carregando...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Gerenciar Turmas</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">{editando ? 'Editar Turma' : 'Nova Turma'}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Tópico"
            value={formData.topico}
            onChange={(e) => setFormData({ ...formData, topico: e.target.value })}
            required
            className="border rounded px-3 py-2"
          />
          <input
            type="number"
            placeholder="Ano"
            value={formData.ano}
            onChange={(e) => setFormData({ ...formData, ano: parseInt(e.target.value) })}
            required
            className="border rounded px-3 py-2"
          />
          <select
            value={formData.semestre}
            onChange={(e) => setFormData({ ...formData, semestre: parseInt(e.target.value) })}
            className="border rounded px-3 py-2"
          >
            <option value="1">1º Semestre</option>
            <option value="2">2º Semestre</option>
          </select>
        </div>
        <div className="mt-4 flex gap-2">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            {editando ? 'Atualizar' : 'Criar'}
          </button>
          {editando && (
            <button
              type="button"
              onClick={() => {
                setEditando(null);
                setFormData({
                  topico: '',
                  ano: new Date().getFullYear(),
                  semestre: 1,
                  alunos: [],
                  avaliacoes: [],
                });
              }}
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 bg-gray-100 border-b">
            <h3 className="font-semibold">Turmas</h3>
          </div>
          <div className="overflow-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium">Tópico</th>
                  <th className="px-6 py-3 text-left text-sm font-medium">Ano/Sem</th>
                  <th className="px-6 py-3 text-left text-sm font-medium">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {turmas?.map((turma) => (
                  <tr key={turma._id}>
                    <td className="px-6 py-4">{turma.topico}</td>
                    <td className="px-6 py-4">{turma.ano}/{turma.semestre}</td>
                    <td className="px-6 py-4 space-x-2">
                      <button
                        onClick={() => {
                          handleEditar(turma);
                          setTurmaSelecionada(turma._id!);
                        }}
                        className="bg-yellow-500 text-white px-2 py-1 rounded text-xs hover:bg-yellow-600"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => {
                          setTurmaSelecionada(turma._id!);
                        }}
                        className="bg-blue-600 text-white px-2 py-1 rounded text-xs hover:bg-blue-700"
                      >
                        Selecionar
                      </button>
                      <button
                        onClick={() => remover(turma._id!)}
                        className="bg-red-600 text-white px-2 py-1 rounded text-xs hover:bg-red-700"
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

        {turmaSelecionada && (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 bg-gray-100 border-b">
              <h3 className="font-semibold">Alunos na Turma</h3>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex gap-2">
                <select
                  value={selecionandoAluno}
                  onChange={(e) => setSelecionandoAluno(e.target.value)}
                  className="flex-1 border rounded px-3 py-2"
                >
                  <option value="">Selecionar aluno...</option>
                  {alunos?.map((aluno) => (
                    <option key={aluno._id} value={aluno._id}>
                      {aluno.nome}
                    </option>
                  ))}
                </select>
                <button
                  onClick={handleMatricular}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Matricular
                </button>
              </div>
              <div className="border rounded">
                {turmas?.find((t) => t._id === turmaSelecionada)?.alunos.length === 0 ? (
                  <p className="p-4 text-gray-600 text-center">Nenhum aluno matriculado</p>
                ) : (
                  <ul className="divide-y">
                    {turmas
                      ?.find((t) => t._id === turmaSelecionada)
                      ?.alunos.map((alunoItem) => {
                        // alunoItem pode ser um objeto populado ou um ID string
                        const alunoId = typeof alunoItem === 'string' ? alunoItem : (alunoItem as any)._id;
                        const nome = typeof alunoItem === 'string' 
                          ? alunos?.find((a) => a._id === alunoItem)?.nome || 'Aluno desconhecido'
                          : (alunoItem as any).nome || 'Aluno desconhecido';
                        return (
                          <li key={alunoId} className="px-4 py-3 flex justify-between items-center">
                            <span>{nome}</span>
                            <button
                              onClick={() => handleDesmatricular(turmaSelecionada, alunoId)}
                              className="bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600"
                            >
                              Desmatricular
                            </button>
                          </li>
                        );
                      })}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Turmas;