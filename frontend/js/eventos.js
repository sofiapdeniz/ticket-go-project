const API = 'http://localhost:3000/api';

async function carregarEventos() {
  const res = await fetch(`${API}/eventos`);
  const eventos = await res.json();
  const container = document.getElementById('eventos-container');
  container.innerHTML = eventos.map(e => `
    <div class="card">
      <h3>${e.nome}</h3>
      <p>📅 ${new Date(e.data).toLocaleString('pt-BR')}</p>
      <p>📍 ${e.local}</p>
      <p>🎟️ Capacidade: ${e.capacidade} | 💰 R$ ${e.preco.toFixed(2)}</p>
    </div>
  `).join('');
}

document.getElementById('eventoForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = {
    nome: document.getElementById('nome').value,
    data: document.getElementById('data').value,
    local: document.getElementById('local').value,
    capacidade: Number(document.getElementById('capacidade').value),
    preco: Number(document.getElementById('preco').value)
  };

  const res = await fetch(`${API}/eventos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  if (res.ok) {
    e.target.reset();
    carregarEventos();
  } else {
    const err = await res.json();
    alert(err.error);
  }
});

carregarEventos();
