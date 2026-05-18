const API = 'http://localhost:3000/api';

async function carregarEventosSelect() {
  const res = await fetch(`${API}/eventos`);
  const eventos = await res.json();
  const select = document.getElementById('evento_id');
  eventos.forEach(e => {
    const opt = document.createElement('option');
    opt.value = e.id;
    opt.textContent = `${e.nome} - R$ ${e.preco.toFixed(2)}`;
    select.appendChild(opt);
  });
}

async function carregarVendas() {
  const res = await fetch(`${API}/vendas`);
  const vendas = await res.json();
  const container = document.getElementById('vendas-container');
  container.innerHTML = vendas.map(v => `
    <div class="card status-${v.status_pagamento}">
      <h3>Compra #${v.id}</h3>
      <p>👤 ${v.comprador_nome} (${v.comprador_email})</p>
      <p>🎟️ ${v.quantidade} ingresso(s) | 💰 R$ ${v.valor_total.toFixed(2)}</p>
      <p>Status: <strong>${v.status_pagamento.toUpperCase()}</strong></p>
    </div>
  `).join('');
}

document.getElementById('compraForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = {
    evento_id: Number(document.getElementById('evento_id').value),
    comprador_nome: document.getElementById('comprador_nome').value,
    comprador_email: document.getElementById('comprador_email').value,
    quantidade: Number(document.getElementById('quantidade').value)
  };

  const res = await fetch(`${API}/vendas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  if (res.ok) {
    e.target.reset();
    carregarVendas();
  } else {
    const err = await res.json();
    alert(err.error);
  }
});

carregarEventosSelect();
carregarVendas();
