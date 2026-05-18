class VendaRepositoryInterface {
  findAll() { throw new Error('Não implementado'); }
  findById(id) { throw new Error('Não implementado'); }
  findByEventoId(eventoId) { throw new Error('Não implementado'); }
  create(venda) { throw new Error('Não implementado'); }
  updateStatus(id, status) { throw new Error('Não implementado'); }
}

module.exports = VendaRepositoryInterface;
