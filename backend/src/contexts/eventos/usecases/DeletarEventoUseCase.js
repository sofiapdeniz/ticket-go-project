class DeletarEventoUseCase {
  constructor(eventoRepository) {
    this.eventoRepository = eventoRepository;
  }

  execute(id) {
    const evento = this.eventoRepository.findById(id);
    if (!evento) throw new Error('Evento não encontrado.');
    this.eventoRepository.delete(id);
  }
}

module.exports = DeletarEventoUseCase;
