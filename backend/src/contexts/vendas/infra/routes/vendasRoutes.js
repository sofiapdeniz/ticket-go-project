const { Router } = require('express');
const VendaController = require('../../controllers/VendaController');

const router = Router();

router.get('/', VendaController.listar);
router.get('/:id', VendaController.buscarPorId);
router.post('/', VendaController.comprar);
router.patch('/:id/pagamento', VendaController.atualizarPagamento);

module.exports = router;
