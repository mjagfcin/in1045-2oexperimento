import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useAlunos, useCriarAluno, useEditarAluno, useRemoverAluno } from '../hooks/useAlunos';
import { useState } from 'react';
const Alunos = () => {
    const { data: alunos, isLoading, error } = useAlunos();
    const { mutate: criar } = useCriarAluno();
    const { mutate: editar } = useEditarAluno();
    const { mutate: remover } = useRemoverAluno();
    const [editando, setEditando] = useState(null);
    const [formData, setFormData] = useState({ nome: '', cpf: '', email: '' });
    const handleSubmit = (e) => {
        e.preventDefault();
        if (editando?._id) {
            editar({ id: editando._id, dados: formData });
        }
        else {
            criar(formData);
        }
        setFormData({ nome: '', cpf: '', email: '' });
        setEditando(null);
    };
    const handleEditar = (aluno) => {
        setEditando(aluno);
        setFormData(aluno);
    };
    if (isLoading)
        return _jsx("div", { className: "text-center py-4", children: "Carregando..." });
    if (error)
        return _jsx("div", { className: "text-center py-4 text-red-600", children: "Erro ao carregar alunos" });
    return (_jsxs("div", { className: "space-y-6", children: [_jsx("h1", { className: "text-3xl font-bold", children: "Gerenciar Alunos" }), _jsxs("form", { onSubmit: handleSubmit, className: "bg-white p-6 rounded-lg shadow", children: [_jsx("h2", { className: "text-xl font-semibold mb-4", children: editando ? 'Editar Aluno' : 'Novo Aluno' }), _jsxs("div", { className: "grid grid-cols-1 gap-4", children: [_jsx("input", { type: "text", placeholder: "Nome", value: formData.nome, onChange: (e) => setFormData({ ...formData, nome: e.target.value }), required: true, className: "border rounded px-3 py-2" }), _jsx("input", { type: "text", placeholder: "CPF (11 d\u00EDgitos)", value: formData.cpf, onChange: (e) => setFormData({ ...formData, cpf: e.target.value }), required: true, className: "border rounded px-3 py-2" }), _jsx("input", { type: "email", placeholder: "Email", value: formData.email, onChange: (e) => setFormData({ ...formData, email: e.target.value }), required: true, className: "border rounded px-3 py-2" }), _jsx("button", { type: "submit", className: "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700", children: editando ? 'Atualizar' : 'Criar' }), editando && (_jsx("button", { type: "button", onClick: () => {
                                    setEditando(null);
                                    setFormData({ nome: '', cpf: '', email: '' });
                                }, className: "bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500", children: "Cancelar" }))] })] }), _jsx("div", { className: "bg-white rounded-lg shadow overflow-hidden", children: _jsxs("table", { className: "w-full", children: [_jsx("thead", { className: "bg-gray-100", children: _jsxs("tr", { children: [_jsx("th", { className: "px-6 py-3 text-left text-sm font-medium", children: "Nome" }), _jsx("th", { className: "px-6 py-3 text-left text-sm font-medium", children: "CPF" }), _jsx("th", { className: "px-6 py-3 text-left text-sm font-medium", children: "Email" }), _jsx("th", { className: "px-6 py-3 text-left text-sm font-medium", children: "A\u00E7\u00F5es" })] }) }), _jsx("tbody", { className: "divide-y", children: alunos?.map((aluno) => (_jsxs("tr", { children: [_jsx("td", { className: "px-6 py-4", children: aluno.nome }), _jsx("td", { className: "px-6 py-4", children: aluno.cpf }), _jsx("td", { className: "px-6 py-4", children: aluno.email }), _jsxs("td", { className: "px-6 py-4 space-x-2", children: [_jsx("button", { onClick: () => handleEditar(aluno), className: "bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600", children: "Editar" }), _jsx("button", { onClick: () => remover({ id: aluno._id }), className: "bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700", children: "Remover" })] })] }, aluno._id))) })] }) })] }));
};
export default Alunos;
