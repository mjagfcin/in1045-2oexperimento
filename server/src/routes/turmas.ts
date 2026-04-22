import { Router } from 'express';
import { listarTurmas, criarTurma, editarTurma, removerTurma, matricularAluno, desmatricularAluno, obterAvaliacoes, salvarAvaliacao, limparTurmas } from '../controllers/turmas';

const router = Router();

// Rotas para turmas
router.get('/', listarTurmas);
router.post('/', criarTurma);
router.put('/:id', editarTurma);
router.delete('/:id', removerTurma);
router.delete('/', limparTurmas); // Rota para limpeza em lote
router.post('/:id/alunos', matricularAluno);
router.delete('/:id/alunos/:alunoId', desmatricularAluno);
router.get('/:id/avaliacoes', obterAvaliacoes);
router.put('/:id/avaliacoes', salvarAvaliacao);

export default router;