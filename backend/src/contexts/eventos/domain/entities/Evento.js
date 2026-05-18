class Evento {
  constructor({ id, nome, data, local, capacidade, preco, created_at }) {
    this.id = id;
    this.nome = nome;
    this.data = data;
    this.local = local;
    this.capacidade = capacidade;
    this.preco = preco;
    this.created_at = created_at;
  }

  jaPassou() {
    return new Date(this.data) < new Date();
  }

  temCapacidade(quantidade) {
    return this.capacidade >= quantidade;
  }

  reduzirCapacidade(quantidade) {
    if (!this.temCapacidade(quantidade)) {
      throw new Error('Capacidade insuficiente para este evento.');
    }
    this.capacidade -= quantidade;
  }
}

module.exports = Evento;
