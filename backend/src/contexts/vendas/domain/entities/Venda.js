class Venda {
  constructor({ id, evento_id, comprador_nome, comprador_email, quantidade, valor_total, status_pagamento, created_at }) {
    this.id = id;
    this.evento_id = evento_id;
    this.comprador_nome = comprador_nome;
    this.comprador_email = comprador_email;
    this.quantidade = quantidade;
    this.valor_total = valor_total;
    this.status_pagamento = status_pagamento;
    this.created_at = created_at;
  }

  static statusValidos() {
    return ['pendente', 'aprovado', 'recusado'];
  }

  statusEhValido(status) {
    return Venda.statusValidos().includes(status);
  }

  estaAprovada() {
    return this.status_pagamento === 'aprovado';
  }
}

module.exports = Venda;
