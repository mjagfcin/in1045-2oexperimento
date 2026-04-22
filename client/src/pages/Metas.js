import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMetas, useCriarMeta, useEditarMeta, useRemoverMeta } from '../hooks/useMetas';
import { useState } from 'react';
const Metas = () => {
    const { data: metas, isLoading, error } = useMetas();
    const { mutate: criar } = useCriarMeta();
    const { mutate: editar } = useEditarMeta();
    const { mutate: remover } = useRemoverMeta();
    const [editando, setEditando] = useState(null);
    const [formData, setFormData] = useState({
        nome: '',
        descricao: '',
        ordem: 1,
    });
    const handleSubmit = (e) => {
        e.preventDefault();
        if (editando?._id) {
            editar({ id: editando._id, dados: formData });
        }
        else {
            criar(formData);
        }
        setFormData({ nome: '', descricao: '', ordem: 1 });
        setEditando(null);
    };
    const handleEditar = (meta) => {
        setEditando(meta);
        setFormData(meta);
    };
    if (isLoading)
        return _jsx("div", { className: "text-center py-4", children: "Carregando..." });
    if (error)
        return _jsx("div", { className: "text-center py-4 text-red-600", children: "Erro ao carregar metas" });
    return (_jsxs("div", { className: "space-y-6", children: [_jsx("h1", { className: "text-3xl font-bold", children: "Gerenciar Metas" }), _jsxs("form", { onSubmit: handleSubmit, className: "bg-white p-6 rounded-lg shadow", children: [_jsx("h2", { className: "text-xl font-semibold mb-4", children: editando ? 'Editar Meta' : 'Nova Meta' }), _jsxs("div", { className: "grid grid-cols-1 gap-4", children: [_jsx("input", { type: "text", placeholder: "Nome da Meta", value: formData.nome, onChange: (e) => setFormData({ ...formData, nome: e.target.value }), required: true, className: "border rounded px-3 py-2" }), _jsx("textarea", { placeholder: "Descri\u00E7\u00E3o", value: formData.descricao, onChange: (e) => setFormData({ ...formData, descricao: e.target.value }), required: true, className: "border rounded px-3 py-2" }), _jsx("input", { type: "number", placeholder: "Ordem", value: formData.ordem, onChange: (e) => setFormData({ ...formData, ordem: parseInt(e.target.value) }), required: true, className: "border rounded px-3 py-2" }), _jsx("button", { type: "submit", className: "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700", children: editando ? 'Atualizar' : 'Criar' }), editando && (_jsx("button", { type: "button", onClick: () => {
                                    setEditando(null);
                                    setFormData({ nome: '', descricao: '', ordem: 1 });
                                }, className: "bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500", children: "Cancelar" }))] })] }), _jsx("div", { className: "bg-white rounded-lg shadow overflow-hidden", children: _jsxs("table", { className: "w-full", children: [_jsx("thead", { className: "bg-gray-100", children: _jsxs("tr", { children: [_jsx("th", { className: "px-6 py-3 text-left text-sm font-medium", children: "Nome" }), _jsx("th", { className: "px-6 py-3 text-left text-sm font-medium", children: "Descri\u00E7\u00E3o" }), _jsx("th", { className: "px-6 py-3 text-left text-sm font-medium", children: "Ordem" }), _jsx("th", { className: "px-6 py-3 text-left text-sm font-medium", children: "A\u00E7\u00F5es" })] }) }), _jsx("tbody", { className: "divide-y", children: metas?.map((meta) => (_jsxs("tr", { children: [_jsx("td", { className: "px-6 py-4 font-medium", children: meta.nome }), _jsx("td", { className: "px-6 py-4", children: meta.descricao }), _jsx("td", { className: "px-6 py-4", children: meta.ordem }), _jsxs("td", { className: "px-6 py-4 space-x-2", children: [_jsx("button", { onClick: () => handleEditar(meta), className: "bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600", children: "Editar" }), _jsx("button", { onClick: () => remover(meta._id), className: "bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700", children: "Remover" })] })] }, meta._id))) })] }) })] }));
};
export default Metas;
