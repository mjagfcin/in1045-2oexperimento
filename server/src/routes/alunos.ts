import { Router } from 'express';
import { listarAlunos, criarAluno, editarAluno, removerAluno, limparAlunos } from '../controllers/alunos';

const router = Router();

// Rotas para alunos
router.get('/', listarAlunos);
router.post('/', criarAluno);
router.put('/:id', editarAluno);
router.delete('/:id', removerAluno);
router.delete('/', limparAlunos); // Rota para limpeza em lote

export default router;