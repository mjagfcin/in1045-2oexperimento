import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import alunosRouter from './routes/alunos';
import turmasRouter from './routes/turmas';
import metasRouter from './routes/metas';
import './models/aluno'; // Importar modelos para populate funcionar
import './models/turma';
import './models/meta';
import './models/notificacao';
import './jobs/notificacoesDiarias'; // Importar job de notificações

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Conexão MongoDB
mongoose.connect(process.env.MONGODB_URI!)
  .then(() => console.log('Conectado ao MongoDB'))
  .catch(err => console.error('Erro ao conectar ao MongoDB:', err));

// Rotas
app.use('/api/alunos', alunosRouter);
app.use('/api/turmas', turmasRouter);
app.use('/api/metas', metasRouter);

// Rota de saúde
app.get('/api/health', (_req, res) => {
  res.json({ status: 'OK' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

export default app;