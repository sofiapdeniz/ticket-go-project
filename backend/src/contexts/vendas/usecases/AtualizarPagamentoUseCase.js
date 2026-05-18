const Venda = require('../domain/entities/Venda');

class AtualizarPagamentoUseCase {
  constructor(vendaRepository) {
    this.vendaRepository = vendaRepository;
  }

  execute(id, status) {
    if (!Venda.statusValidos().includes(status)) {
      throw new Error(`Status inválido. Use: ${Venda.statusValidos().join(', ')}`);
    }

    const venda = this.vendaRepository.findById(id);
    if (!venda) throw new Error('Venda não encontrada.');

    return this.vendaRepository.updateStatus(id, status);
  }
}

module.exports = AtualizarPagamentoUseCase;
