const Evento = require('../../../eventos/domain/entities/Evento');

class ComprarIngressoUseCase {
  constructor(vendaRepository, eventoRepository) {
    this.vendaRepository = vendaRepository;
    this.eventoRepository = eventoRepository;
  }

  execute({ evento_id, comprador_nome, comprador_email, quantidade }) {
    if (!evento_id || !comprador_nome || !comprador_email || !quantidade) {
      throw new Error('Todos os campos são obrigatórios.');
    }

    const evento = this.eventoRepository.findById(evento_id);
    if (!evento) throw new Error('Evento não encontrado.');

    // Regra: impedir compra para eventos passados
    if (evento.jaPassou()) {
      throw new Error('Não é possível comprar ingressos para eventos que já ocorreram.');
    }

    // Regra: não vender acima da capacidade
    const vendidos = this.vendaRepository.quantidadeVendidaPorEvento(evento_id);
    const disponivel = evento.capacidade - vendidos;

    if (quantidade > disponivel) {
      throw new Error(`Capacidade insuficiente. Disponível: ${disponivel} ingresso(s).`);
    }

    const valor_total = quantidade * evento.preco;

    return this.vendaRepository.create({
      evento_id,
      comprador_nome,
      comprador_email,
      quantidade,
      valor_total,
      status_pagamento: 'pendente'
    });
  }
}

module.exports = ComprarIngressoUseCase;
