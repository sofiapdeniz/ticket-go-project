class ListarEventosUseCase {
  constructor(eventoRepository) {
    this.eventoRepository = eventoRepository;
  }

  execute() {
    return this.eventoRepository.findAll();
  }
}

module.exports = ListarEventosUseCase;
