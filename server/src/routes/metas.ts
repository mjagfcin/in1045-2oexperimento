import { Router } from 'express';
import { listarMetas, criarMeta, editarMeta, removerMeta, limparMetas } from '../controllers/metas';

const router = Router();

// Rotas para metas
router.get('/', listarMetas);
router.post('/', criarMeta);
router.put('/:id', editarMeta);
router.delete('/:id', removerMeta);
router.delete('/', limparMetas); // Rota para limpeza em lote

export default router;