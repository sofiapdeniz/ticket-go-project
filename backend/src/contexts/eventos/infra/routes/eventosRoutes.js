const { Router } = require('express');
const EventoController = require('../../controllers/EventoController');

const router = Router();

router.get('/', EventoController.listar);
router.get('/:id', EventoController.buscarPorId);
router.post('/', EventoController.criar);
router.delete('/:id', EventoController.deletar);

module.exports = router;
