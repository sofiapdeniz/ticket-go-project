const EventoRepository = require('../infra/repositories/EventoRepository');
const CriarEventoUseCase = require('../usecases/CriarEventoUseCase');
const ListarEventosUseCase = require('../usecases/ListarEventosUseCase');
const DeletarEventoUseCase = require('../usecases/DeletarEventoUseCase');

const eventoRepository = new EventoRepository();

class EventoController {
  static listar(req, res) {
    const useCase = new ListarEventosUseCase(eventoRepository);
    const eventos = useCase.execute();
    res.json(eventos);
  }

  static buscarPorId(req, res) {
    const evento = eventoRepository.findById(req.params.id);
    if (!evento) return res.status(404).json({ error: 'Evento não encontrado.' });
    res.json(evento);
  }

  static criar(req, res) {
    try {
      const useCase = new CriarEventoUseCase(eventoRepository);
      const evento = useCase.execute(req.body);
      res.status(201).json(evento);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static deletar(req, res) {
    try {
      const useCase = new DeletarEventoUseCase(eventoRepository);
      useCase.execute(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

module.exports = EventoController;
