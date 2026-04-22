import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './index.css';
import Alunos from './pages/Alunos';
import Turmas from './pages/Turmas';
import Metas from './pages/Metas';
import Avaliacoes from './pages/Avaliacoes';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <nav className="bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-4 py-4 flex gap-4">
              <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium">
                Alunos
              </Link>
              <Link to="/turmas" className="text-blue-600 hover:text-blue-800 font-medium">
                Turmas
              </Link>
              <Link to="/metas" className="text-blue-600 hover:text-blue-800 font-medium">
                Metas
              </Link>
              <Link to="/avaliacoes" className="text-blue-600 hover:text-blue-800 font-medium">
                Avaliações
              </Link>
            </div>
          </nav>
          <main className="max-w-7xl mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Alunos />} />
              <Route path="/turmas" element={<Turmas />} />
              <Route path="/metas" element={<Metas />} />
              <Route path="/avaliacoes" element={<Avaliacoes />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;