import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useTurmas, useCriarTurma, useEditarTurma, useRemoverTurma, useMatricularAluno, useDesmatricularAluno } from '../hooks/useTurmas';
import { useAlunos } from '../hooks/useAlunos';
import { useState } from 'react';
const Turmas = () => {
    const { data: turmas, isLoading: loadingTurmas } = useTurmas();
    const { data: alunos } = useAlunos();
    const { mutate: criar } = useCriarTurma();
    const { mutate: editar } = useEditarTurma();
    const { mutate: remover } = useRemoverTurma();
    const { mutate: matricular } = useMatricularAluno();
    const { mutate: desmatricular } = useDesmatricularAluno();
    const [editando, setEditando] = useState(null);
    const [formData, setFormData] = useState({
        topico: '',
        ano: new Date().getFullYear(),
        semestre: 1,
        alunos: [],
        avaliacoes: [],
    });
    const [selecionandoAluno, setSelecionandoAluno] = useState('');
    const [turmaSelecionada, setTurmaSelecionada] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        if (editando?._id) {
            editar({ id: editando._id, dados: formData });
        }
        else {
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
    const handleEditar = (turma) => {
        setEditando(turma);
        setFormData(turma);
    };
    const handleMatricular = () => {
        if (turmaSelecionada && selecionandoAluno) {
            matricular({ turmaId: turmaSelecionada, alunoId: selecionandoAluno });
            setSelecionandoAluno('');
        }
    };
    const handleDesmatricular = (turmaId, alunoId) => {
        desmatricular({ turmaId, alunoId });
    };
    if (loadingTurmas)
        return _jsx("div", { className: "text-center py-4", children: "Carregando..." });
    return (_jsxs("div", { className: "space-y-6", children: [_jsx("h1", { className: "text-3xl font-bold", children: "Gerenciar Turmas" }), _jsxs("form", { onSubmit: handleSubmit, className: "bg-white p-6 rounded-lg shadow", children: [_jsx("h2", { className: "text-xl font-semibold mb-4", children: editando ? 'Editar Turma' : 'Nova Turma' }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [_jsx("input", { type: "text", placeholder: "T\u00F3pico", value: formData.topico, onChange: (e) => setFormData({ ...formData, topico: e.target.value }), required: true, className: "border rounded px-3 py-2" }), _jsx("input", { type: "number", placeholder: "Ano", value: formData.ano, onChange: (e) => setFormData({ ...formData, ano: parseInt(e.target.value) }), required: true, className: "border rounded px-3 py-2" }), _jsxs("select", { value: formData.semestre, onChange: (e) => setFormData({ ...formData, semestre: parseInt(e.target.value) }), className: "border rounded px-3 py-2", children: [_jsx("option", { value: "1", children: "1\u00BA Semestre" }), _jsx("option", { value: "2", children: "2\u00BA Semestre" })] })] }), _jsxs("div", { className: "mt-4 flex gap-2", children: [_jsx("button", { type: "submit", className: "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700", children: editando ? 'Atualizar' : 'Criar' }), editando && (_jsx("button", { type: "button", onClick: () => {
                                    setEditando(null);
                                    setFormData({
                                        topico: '',
                                        ano: new Date().getFullYear(),
                                        semestre: 1,
                                        alunos: [],
                                        avaliacoes: [],
                                    });
                                }, className: "bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500", children: "Cancelar" }))] })] }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [_jsxs("div", { className: "bg-white rounded-lg shadow overflow-hidden", children: [_jsx("div", { className: "px-6 py-4 bg-gray-100 border-b", children: _jsx("h3", { className: "font-semibold", children: "Turmas" }) }), _jsx("div", { className: "overflow-auto", children: _jsxs("table", { className: "w-full", children: [_jsx("thead", { className: "bg-gray-50", children: _jsxs("tr", { children: [_jsx("th", { className: "px-6 py-3 text-left text-sm font-medium", children: "T\u00F3pico" }), _jsx("th", { className: "px-6 py-3 text-left text-sm font-medium", children: "Ano/Sem" }), _jsx("th", { className: "px-6 py-3 text-left text-sm font-medium", children: "A\u00E7\u00F5es" })] }) }), _jsx("tbody", { className: "divide-y", children: turmas?.map((turma) => (_jsxs("tr", { children: [_jsx("td", { className: "px-6 py-4", children: turma.topico }), _jsxs("td", { className: "px-6 py-4", children: [turma.ano, "/", turma.semestre] }), _jsxs("td", { className: "px-6 py-4 space-x-2", children: [_jsx("button", { onClick: () => {
                                                                    handleEditar(turma);
                                                                    setTurmaSelecionada(turma._id);
                                                                }, className: "bg-yellow-500 text-white px-2 py-1 rounded text-xs hover:bg-yellow-600", children: "Editar" }), _jsx("button", { onClick: () => {
                                                                    setTurmaSelecionada(turma._id);
                                                                }, className: "bg-blue-600 text-white px-2 py-1 rounded text-xs hover:bg-blue-700", children: "Selecionar" }), _jsx("button", { onClick: () => remover(turma._id), className: "bg-red-600 text-white px-2 py-1 rounded text-xs hover:bg-red-700", children: "Remover" })] })] }, turma._id))) })] }) })] }), turmaSelecionada && (_jsxs("div", { className: "bg-white rounded-lg shadow overflow-hidden", children: [_jsx("div", { className: "px-6 py-4 bg-gray-100 border-b", children: _jsx("h3", { className: "font-semibold", children: "Alunos na Turma" }) }), _jsxs("div", { className: "p-6 space-y-4", children: [_jsxs("div", { className: "flex gap-2", children: [_jsxs("select", { value: selecionandoAluno, onChange: (e) => setSelecionandoAluno(e.target.value), className: "flex-1 border rounded px-3 py-2", children: [_jsx("option", { value: "", children: "Selecionar aluno..." }), alunos?.map((aluno) => (_jsx("option", { value: aluno._id, children: aluno.nome }, aluno._id)))] }), _jsx("button", { onClick: handleMatricular, className: "bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700", children: "Matricular" })] }), _jsx("div", { className: "border rounded", children: turmas?.find((t) => t._id === turmaSelecionada)?.alunos.length === 0 ? (_jsx("p", { className: "p-4 text-gray-600 text-center", children: "Nenhum aluno matriculado" })) : (_jsx("ul", { className: "divide-y", children: turmas
                                                ?.find((t) => t._id === turmaSelecionada)
                                                ?.alunos.map((alunoId) => {
                                                const aluno = alunos?.find((a) => a._id === alunoId);
                                                return (_jsxs("li", { className: "px-4 py-3 flex justify-between items-center", children: [_jsx("span", { children: aluno?.nome || 'Aluno desconhecido' }), _jsx("button", { onClick: () => handleDesmatricular(turmaSelecionada, alunoId), className: "bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600", children: "Desmatricular" })] }, alunoId));
                                            }) })) })] })] }))] })] }));
};
export default Turmas;
