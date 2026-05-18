const { db } = require('../../../../shared/database/database');
const Venda = require('../../domain/entities/Venda');

class VendaRepository {
  findAll() {
    return db.prepare('SELECT * FROM vendas').all().map(row => new Venda(row));
  }

  findById(id) {
    const row = db.prepare('SELECT * FROM vendas WHERE id = ?').get(id);
    return row ? new Venda(row) : null;
  }

  findByEventoId(eventoId) {
    return db.prepare('SELECT * FROM vendas WHERE evento_id = ?').all(eventoId).map(row => new Venda(row));
  }

  quantidadeVendidaPorEvento(eventoId) {
    const result = db.prepare(
      "SELECT COALESCE(SUM(quantidade), 0) as total FROM vendas WHERE evento_id = ? AND status_pagamento != 'recusado'"
    ).get(eventoId);
    return result.total;
  }

  create({ evento_id, comprador_nome, comprador_email, quantidade, valor_total, status_pagamento }) {
    const stmt = db.prepare(
      'INSERT INTO vendas (evento_id, comprador_nome, comprador_email, quantidade, valor_total, status_pagamento) VALUES (?, ?, ?, ?, ?, ?)'
    );
    const result = stmt.run(evento_id, comprador_nome, comprador_email, quantidade, valor_total, status_pagamento);
    return this.findById(result.lastInsertRowid);
  }

  updateStatus(id, status) {
    db.prepare('UPDATE vendas SET status_pagamento = ? WHERE id = ?').run(status, id);
    return this.findById(id);
  }
}

module.exports = VendaRepository;
