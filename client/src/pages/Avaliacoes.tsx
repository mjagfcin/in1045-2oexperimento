import { useTurmas } from '../hooks/useTurmas';
import { useMetas } from '../hooks/useMetas';
import { useAlunos } from '../hooks/useAlunos';
import { turmasAPI } from '../api/turmas';
import { useState } from 'react';

const Avaliacoes = () => {
  const { data: turmas, isLoading: loadingTurmas } = useTurmas();
  const { data: metas, isLoading: loadingMetas } = useMetas();
  const { data: alunos } = useAlunos();
  const [turmaSelecionada, setTurmaSelecionada] = useState<string>('');
  const [loadingAvaliacoes, setLoadingAvaliacoes] = useState(false);

  const turmaAtual = turmas?.find((t) => t._id === turmaSelecionada);

  const handleSalvarAvaliacao = async (alunoId: string, metaId: string, conceito: 'MANA' | 'MPA' | 'MA' | null) => {
    try {
      setLoadingAvaliacoes(true);
      await turmasAPI.salvarAvaliacao(turmaSelecionada, { alunoId, metaId, conceito });
      // Aqui você poderia atualizar o estado local ou revalidar a turma
    } catch (error) {
      console.error('Erro ao salvar avaliação:', error);
    } finally {
      setLoadingAvaliacoes(false);
    }
  };

  const getConceito = (alunoId: string, metaId: string) => {
    return turmaAtual?.avaliacoes.find((a) => a.alunoId === alunoId && a.metaId === metaId)?.conceito || null;
  };

  if (loadingTurmas || loadingMetas) return <div className="text-center py-4">Carregando...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Gerenciar Avaliações</h1>

      <div className="bg-white p-6 rounded-lg shadow">
        <label className="block text-sm font-medium mb-2">Selecione uma Turma:</label>
        <select
          value={turmaSelecionada}
          onChange={(e) => setTurmaSelecionada(e.target.value)}
          className="w-full border rounded px-3 py-2"
        >
          <option value="">Selecionar turma...</option>
          {turmas?.map((turma) => (
            <option key={turma._id} value={turma._id}>
              {turma.topico} - {turma.ano}/{turma.semestre}
            </option>
          ))}
        </select>
      </div>

      {turmaSelecionada && turmaAtual && (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold">
              {turmaAtual.topico} ({turmaAtual.ano}/{turmaAtual.semestre})
            </h2>
          </div>
          {turmaAtual.alunos.length === 0 ? (
            <div className="p-6 text-center text-gray-600">Nenhum aluno matriculado nesta turma</div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-100 sticky top-0">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium">Aluno</th>
                  {metas?.map((meta) => (
                    <th key={meta._id} className="px-4 py-3 text-center text-xs font-medium">
                      {meta.nome}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {turmaAtual.alunos.map((alunoId) => {
                  const aluno = alunos?.find((a) => a._id === alunoId);
                  return (
                    <tr key={alunoId}>
                      <td className="px-6 py-4 font-medium">{aluno?.nome || 'Desconhecido'}</td>
                      {metas?.map((meta) => (
                        <td key={meta._id} className="px-4 py-4 text-center">
                          <select
                            value={getConceito(alunoId as string, meta._id as string) || ''}
                            onChange={(e) =>
                              handleSalvarAvaliacao(
                                alunoId as string,
                                meta._id as string,
                                (e.target.value as 'MANA' | 'MPA' | 'MA') || null
                              )
                            }
                            disabled={loadingAvaliacoes}
                            className="border rounded px-2 py-1 text-sm"
                          >
                            <option value="">-</option>
                            <option value="MANA">MANA</option>
                            <option value="MPA">MPA</option>
                            <option value="MA">MA</option>
                          </select>
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

export default Avaliacoes;