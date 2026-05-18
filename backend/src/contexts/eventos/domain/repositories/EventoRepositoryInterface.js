// Interface/contrato do repositório de Eventos
// Implementação concreta fica em infra/repositories

class EventoRepositoryInterface {
  findAll() { throw new Error('Não implementado'); }
  findById(id) { throw new Error('Não implementado'); }
  create(evento) { throw new Error('Não implementado'); }
  updateCapacidade(id, capacidade) { throw new Error('Não implementado'); }
  delete(id) { throw new Error('Não implementado'); }
}

module.exports = EventoRepositoryInterface;
