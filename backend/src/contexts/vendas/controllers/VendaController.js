const VendaRepository = require('../infra/repositories/VendaRepository');
const EventoRepository = require('../../eventos/infra/repositories/EventoRepository');
const ComprarIngressoUseCase = require('../usecases/ComprarIngressoUseCase');
const AtualizarPagamentoUseCase = require('../usecases/AtualizarPagamentoUseCase');

const vendaRepository = new VendaRepository();
const eventoRepository = new EventoRepository();

class VendaController {
  static listar(req, res) {
    const vendas = vendaRepository.findAll();
    res.json(vendas);
  }

  static buscarPorId(req, res) {
    const venda = vendaRepository.findById(req.params.id);
    if (!venda) return res.status(404).json({ error: 'Venda não encontrada.' });
    res.json(venda);
  }

  static comprar(req, res) {
    try {
      const useCase = new ComprarIngressoUseCase(vendaRepository, eventoRepository);
      const venda = useCase.execute(req.body);
      res.status(201).json(venda);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static atualizarPagamento(req, res) {
    try {
      const useCase = new AtualizarPagamentoUseCase(vendaRepository);
      const venda = useCase.execute(req.params.id, req.body.status);
      res.json(venda);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

module.exports = VendaController;
