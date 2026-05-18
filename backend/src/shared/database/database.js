const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, '..', '..', '..', 'database.db'));

function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS eventos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      data TEXT NOT NULL,
      local TEXT NOT NULL,
      capacidade INTEGER NOT NULL,
      preco REAL NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS vendas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      evento_id INTEGER NOT NULL,
      comprador_nome TEXT NOT NULL,
      comprador_email TEXT NOT NULL,
      quantidade INTEGER NOT NULL,
      valor_total REAL NOT NULL,
      status_pagamento TEXT NOT NULL DEFAULT 'pendente',
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (evento_id) REFERENCES eventos(id)
    );
  `);
}

module.exports = { db, initDatabase };
