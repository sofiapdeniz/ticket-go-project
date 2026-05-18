const express = require('express');
const cors = require('cors');
const { initDatabase } = require('./shared/database/database');
const eventosRoutes = require('./contexts/eventos/infra/routes/eventosRoutes');
const vendasRoutes = require('./contexts/vendas/infra/routes/vendasRoutes');

const app = express();
app.use(cors());
app.use(express.json());

initDatabase();

app.use('/api/eventos', eventosRoutes);
app.use('/api/vendas', vendasRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
