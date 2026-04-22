import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useTurmas } from '../hooks/useTurmas';
import { useMetas } from '../hooks/useMetas';
import { useAlunos } from '../hooks/useAlunos';
import { turmasAPI } from '../api/turmas';
import { useState } from 'react';
const Avaliacoes = () => {
    const { data: turmas, isLoading: loadingTurmas } = useTurmas();
    const { data: metas, isLoading: loadingMetas } = useMetas();
    const { data: alunos } = useAlunos();
    const [turmaSelecionada, setTurmaSelecionada] = useState('');
    const [loadingAvaliacoes, setLoadingAvaliacoes] = useState(false);
    const turmaAtual = turmas?.find((t) => t._id === turmaSelecionada);
    const handleSalvarAvaliacao = async (alunoId, metaId, conceito) => {
        try {
            setLoadingAvaliacoes(true);
            await turmasAPI.salvarAvaliacao(turmaSelecionada, { alunoId, metaId, conceito });
            // Aqui você poderia atualizar o estado local ou revalidar a turma
        }
        catch (error) {
            console.error('Erro ao salvar avaliação:', error);
        }
        finally {
            setLoadingAvaliacoes(false);
        }
    };
    const getConceito = (alunoId, metaId) => {
        return turmaAtual?.avaliacoes.find((a) => a.alunoId === alunoId && a.metaId === metaId)?.conceito || null;
    };
    if (loadingTurmas || loadingMetas)
        return _jsx("div", { className: "text-center py-4", children: "Carregando..." });
    return (_jsxs("div", { className: "space-y-6", children: [_jsx("h1", { className: "text-3xl font-bold", children: "Gerenciar Avalia\u00E7\u00F5es" }), _jsxs("div", { className: "bg-white p-6 rounded-lg shadow", children: [_jsx("label", { className: "block text-sm font-medium mb-2", children: "Selecione uma Turma:" }), _jsxs("select", { value: turmaSelecionada, onChange: (e) => setTurmaSelecionada(e.target.value), className: "w-full border rounded px-3 py-2", children: [_jsx("option", { value: "", children: "Selecionar turma..." }), turmas?.map((turma) => (_jsxs("option", { value: turma._id, children: [turma.topico, " - ", turma.ano, "/", turma.semestre] }, turma._id)))] })] }), turmaSelecionada && turmaAtual && (_jsxs("div", { className: "bg-white rounded-lg shadow overflow-x-auto", children: [_jsx("div", { className: "p-6 border-b", children: _jsxs("h2", { className: "text-xl font-semibold", children: [turmaAtual.topico, " (", turmaAtual.ano, "/", turmaAtual.semestre, ")"] }) }), turmaAtual.alunos.length === 0 ? (_jsx("div", { className: "p-6 text-center text-gray-600", children: "Nenhum aluno matriculado nesta turma" })) : (_jsxs("table", { className: "w-full", children: [_jsx("thead", { className: "bg-gray-100 sticky top-0", children: _jsxs("tr", { children: [_jsx("th", { className: "px-6 py-3 text-left text-sm font-medium", children: "Aluno" }), metas?.map((meta) => (_jsx("th", { className: "px-4 py-3 text-center text-xs font-medium", children: meta.nome }, meta._id)))] }) }), _jsx("tbody", { className: "divide-y", children: turmaAtual.alunos.map((alunoId) => {
                                    const aluno = alunos?.find((a) => a._id === alunoId);
                                    return (_jsxs("tr", { children: [_jsx("td", { className: "px-6 py-4 font-medium", children: aluno?.nome || 'Desconhecido' }), metas?.map((meta) => (_jsx("td", { className: "px-4 py-4 text-center", children: _jsxs("select", { value: getConceito(alunoId, meta._id) || '', onChange: (e) => handleSalvarAvaliacao(alunoId, meta._id, e.target.value || null), disabled: loadingAvaliacoes, className: "border rounded px-2 py-1 text-sm", children: [_jsx("option", { value: "", children: "-" }), _jsx("option", { value: "MANA", children: "MANA" }), _jsx("option", { value: "MPA", children: "MPA" }), _jsx("option", { value: "MA", children: "MA" })] }) }, meta._id)))] }, alunoId));
                                }) })] }))] }))] }));
};
export default Avaliacoes;
