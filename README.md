# 🎫 Sistema de Compra de Ingressos

Sistema completo com backend (API REST) e frontend básico, aplicando DDD (Domain-Driven Design) com separação em Bounded Contexts.

## Arquitetura

```
Controller → UseCase → Domain (Entity) → Repository
```

### Bounded Contexts
- **Eventos**: Cadastro e gerenciamento de eventos
- **Vendas**: Compra de ingressos e controle de pagamento

### Regras de Negócio
- Não vender acima da capacidade do evento
- Impedir compra para eventos com data passada
- Validar status do pagamento (pendente, aprovado, recusado)

## Como Rodar

### Backend
```bash
cd backend
npm install
npm run dev
```
API disponível em `http://localhost:3000`

### Frontend
Abra `frontend/index.html` no navegador (ou use Live Server).

## Endpoints da API

### Eventos
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | /api/eventos | Listar todos |
| GET | /api/eventos/:id | Buscar por ID |
| POST | /api/eventos | Criar evento |
| DELETE | /api/eventos/:id | Deletar evento |

### Vendas
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | /api/vendas | Listar todas |
| GET | /api/vendas/:id | Buscar por ID |
| POST | /api/vendas | Comprar ingresso |
| PATCH | /api/vendas/:id/pagamento | Atualizar status |

## Tecnologias
- Node.js + Express
- SQLite (better-sqlite3)
- HTML, CSS, JavaScript (Vanilla)
# ticket-go-project
