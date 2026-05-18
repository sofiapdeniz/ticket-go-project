const { db } = require('../../../../shared/database/database');
const Evento = require('../../domain/entities/Evento');

class EventoRepository {
  findAll() {
    const rows = db.prepare('SELECT * FROM eventos').all();
    return rows.map(row => new Evento(row));
  }

  findById(id) {
    const row = db.prepare('SELECT * FROM eventos WHERE id = ?').get(id);
    return row ? new Evento(row) : null;
  }

  create({ nome, data, local, capacidade, preco }) {
    const stmt = db.prepare(
      'INSERT INTO eventos (nome, data, local, capacidade, preco) VALUES (?, ?, ?, ?, ?)'
    );
    const result = stmt.run(nome, data, local, capacidade, preco);
    return this.findById(result.lastInsertRowid);
  }

  updateCapacidade(id, capacidade) {
    db.prepare('UPDATE eventos SET capacidade = ? WHERE id = ?').run(capacidade, id);
  }

  delete(id) {
    db.prepare('DELETE FROM eventos WHERE id = ?').run(id);
  }
}

module.exports = EventoRepository;
