# Clinica Vet - Agendamento de Consultas Veterinarias

Projeto individual desenvolvido em **TypeScript** com **Express** para a disciplina **Projeto e Arquitetura de Sistemas** (UNIFOR - Prof. Americo Sampaio).

## Estrutura do Projeto

- `backend/appointment-service/`: Microsservico de consultas (porta `3001`) com MVC, Camadas e padroes GRASP/GoF.
- `backend/audit-service/`: Microsservico de auditoria/historico (porta `3002`) com MVC e Camadas.
- `frontend/`: Servidor e interface web separados do backend (porta `3000`).
- `start-all.ts`: Script para iniciar os tres servicos simultaneamente em ambiente local.
- `docs/`:
  - [descricao-sistema.md](docs/descricao-sistema.md)
  - [padroes-projeto.md](docs/padroes-projeto.md)
  - [arquitetura-trabalho3.md](docs/arquitetura-trabalho3.md)

## Como Executar

Requisito: Node.js 22.6 ou superior.

```bash
npm install
npm start
```

Depois, acesse o frontend no navegador:

```text
http://localhost:3000
```

Para executar cada servico separadamente (em terminais diferentes):

```bash
npm run start:appointments
npm run start:audit
npm run start:frontend
```

## Como Executar com Docker

```bash
docker compose up --build
```
