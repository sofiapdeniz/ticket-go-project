class CriarEventoUseCase {
  constructor(eventoRepository) {
    this.eventoRepository = eventoRepository;
  }

  execute({ nome, data, local, capacidade, preco }) {
    if (!nome || !data || !local || !capacidade || !preco) {
      throw new Error('Todos os campos são obrigatórios.');
    }
    if (new Date(data) < new Date()) {
      throw new Error('Não é possível criar evento com data passada.');
    }
    if (capacidade <= 0) {
      throw new Error('Capacidade deve ser maior que zero.');
    }
    return this.eventoRepository.create({ nome, data, local, capacidade, preco });
  }
}

module.exports = CriarEventoUseCase;
