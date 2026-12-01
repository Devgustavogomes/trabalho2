# Arquitetura do Sistema - Terceiro Trabalho

**Disciplina:** Projeto e Arquitetura de Sistemas  
**Professor:** Americo Sampaio  
**Sistema:** Clinica Vet - Agendamento de Consultas Veterinarias  

---

## 1. Visao Geral da Arquitetura

Dando continuidade ao sistema do primeiro trabalho, a aplicacao foi estruturada seguindo os padroes arquiteturais **MVC**, **Camadas (Layers)**, **Microservices** e **Front-Back Separados**, dividindo o sistema em tres processos independentes:

1. **Frontend (`frontend/`, porta 3000):** aplicacao web estatica responsavel exclusivamente pela interface com o usuario (View).
2. **Microsservico de Consultas (`backend/appointment-service/`, porta 3001):** API REST responsavel pelo CRUD de consultas e regras de precificacao.
3. **Microsservico de Auditoria (`backend/audit-service/`, porta 3002):** API REST independente responsavel por registrar e consultar o historico de operacoes.

---

## 2. Como os Padroes se Refletem no Codigo

### 2.1. MVC (Model-View-Controller)
- **Model:**
  - `backend/appointment-service/src/models/Appointment.ts`: representa a entidade de consulta, suas validacoes e calculo de valor.
  - `backend/audit-service/src/models/AuditEntry.ts`: representa um registro de auditoria.
- **View:**
  - `frontend/public/index.html`, `frontend/public/styles.css` e `frontend/public/app.js`: camada visual que exibe as tabelas, formularios e mensagens ao usuario, sem conter regras de negocio ou acesso direto a arquivos.
- **Controller:**
  - `backend/appointment-service/src/controllers/AppointmentController.ts` e `backend/audit-service/src/controllers/AuditController.ts`: recebem as requisicoes HTTP, extraem parametros/JSON, acionam a camada de servico e devolvem a resposta HTTP adequada.

### 2.2. Camadas (Layers)
Cada microsservico no backend e organizado internamente em quatro camadas bem definidas:
1. **Camada de Rotas e Controle (API/Presentation):** `routes/` e `controllers/` tratam o protocolo HTTP/REST.
2. **Camada de Servico (Business/Service Layer):** `services/AppointmentService.ts` e `services/AuditService.ts` concentram os casos de uso e coordenam as operacoes.
3. **Camada de Repositorio (Persistence Layer):** `repositories/AppointmentRepository.ts` e `repositories/AuditRepository.ts` isolam a leitura e gravacao nos arquivos JSON (`data/appointments.json` e `data/logs.json`).
4. **Camada de Dominio e Padroes (Domain Layer):** `models/` e `patterns/` (`DatabaseConnection`, `AppointmentFactory`, `PricingStrategy`, `EventBus`).

### 2.3. Microservices
Em vez de um monolito unico, o backend foi dividido em dois microsservicos independentes:
- **Appointment Service (`backend/appointment-service/`):** possui seu proprio servidor Express (porta `3001`), suas rotas (`/api/appointments`) e sua propria base de dados (`appointments.json`).
- **Audit Service (`backend/audit-service/`):** possui seu proprio servidor Express (porta `3002`), suas rotas (`/api/logs`) e sua propria base de dados (`logs.json`).
- **Comunicacao entre Microsservicos:** quando uma consulta e criada, atualizada ou removida no `AppointmentService`, o `EventBus` (Observer) dispara uma notificacao e o `appointment-service/src/server.ts` envia uma requisicao HTTP `POST` para `http://localhost:3002/api/logs` no `audit-service`.

### 2.4. Servico e Front-Back Separados (Item 2.2)
- O `frontend/` roda em um servidor proprio na porta `3000` (`frontend/server.ts`), completamente desacoplado dos backends.
- Os endpoints consumidos ficam configurados em `frontend/public/config.js` (`APPOINTMENT_API_URL` e `AUDIT_API_URL`).
- O navegador faz chamadas REST via `fetch` com suporte a **CORS** habilitado nos dois microsservicos (`Access-Control-Allow-Origin: *`).
