import { Router } from 'express';
import { listarMetas, criarMeta, editarMeta, removerMeta } from '../controllers/metas';

const router = Router();

// Rotas para metas
router.get('/', listarMetas);
router.post('/', criarMeta);
router.put('/:id', editarMeta);
router.delete('/:id', removerMeta);

export default router;