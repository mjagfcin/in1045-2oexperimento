import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './index.css';
import Alunos from './pages/Alunos';
import Turmas from './pages/Turmas';
import Metas from './pages/Metas';
import Avaliacoes from './pages/Avaliacoes';
const queryClient = new QueryClient();
function App() {
    return (_jsx(QueryClientProvider, { client: queryClient, children: _jsx(BrowserRouter, { children: _jsxs("div", { className: "min-h-screen bg-gray-50", children: [_jsx("nav", { className: "bg-white shadow-sm", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 py-4 flex gap-4", children: [_jsx(Link, { to: "/", className: "text-blue-600 hover:text-blue-800 font-medium", children: "Alunos" }), _jsx(Link, { to: "/turmas", className: "text-blue-600 hover:text-blue-800 font-medium", children: "Turmas" }), _jsx(Link, { to: "/metas", className: "text-blue-600 hover:text-blue-800 font-medium", children: "Metas" }), _jsx(Link, { to: "/avaliacoes", className: "text-blue-600 hover:text-blue-800 font-medium", children: "Avalia\u00E7\u00F5es" })] }) }), _jsx("main", { className: "max-w-7xl mx-auto px-4 py-8", children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Alunos, {}) }), _jsx(Route, { path: "/turmas", element: _jsx(Turmas, {}) }), _jsx(Route, { path: "/metas", element: _jsx(Metas, {}) }), _jsx(Route, { path: "/avaliacoes", element: _jsx(Avaliacoes, {}) })] }) })] }) }) }));
}
export default App;
