# Padroes de Projeto Utilizados (GRASP e GoF)

O sistema foi implementado em **TypeScript** com **Express** seguindo uma arquitetura em camadas (`routes`, `controllers`, `services`, `repositories`, `models`, `patterns` e `types`). Abaixo estao detalhados os padroes **GRASP** e **GoF** aplicados no cadastro de **Consultas** (`Appointment`).

---

## 1. Padroes GRASP

### 1.1. Controller
- **Onde foi usado:** `src/controllers/AppointmentController.ts` (chamado por `src/routes/appointmentRoutes.ts`)
- **Explicacao:** Recebe as requisicoes HTTP vindas da interface web via Express, extrai os parametros de busca ou o corpo JSON e delega a execucao da regra de negocio para o `AppointmentService`, retornando o codigo de status HTTP adequado.

### 1.2. Information Expert
- **Onde foi usado:** `src/models/Appointment.ts`
- **Explicacao:** A classe `Appointment` concentra o conhecimento sobre seus proprios dados e regras de validacao (`validate()`), alem de encapsular o recalculo do seu valor final (`recalculatePrice()`).

### 1.3. Creator
- **Onde foi usado:** `src/repositories/AppointmentRepository.ts` e `src/services/AppointmentService.ts`
- **Explicacao:** O servico e o repositorio coordenam a criacao e reconstrucao das instancias da classe `Appointment` a partir dos dados recebidos da API ou lidos do arquivo JSON.

### 1.4. Low Coupling e High Cohesion
- **Onde foi usado:** Na divisao entre `AppointmentController`, `AppointmentService`, `AppointmentRepository` e `Appointment`.
- **Explicacao:** Cada camada possui uma responsabilidade unica e bem definida. O controlador nao acessa o arquivo JSON diretamente, e o servico nao depende de detalhes de HTTP ou do Express.

---

## 2. Padroes GoF

### 2.1. Singleton
- **Onde foi usado:** `src/patterns/DatabaseConnection.ts` e `src/patterns/EventBus.ts`
- **Explicacao:** A classe `DatabaseConnection` garante uma unica instancia compartilhada para leitura e gravacao do arquivo `data/db.json` durante toda a execucao, acessada por `DatabaseConnection.getInstance()`. O mesmo padrao e aplicado ao `EventBus`.

### 2.2. Factory Method
- **Onde foi usado:** `src/patterns/AppointmentFactory.ts`
- **Explicacao:** A classe `AppointmentFactory` centraliza a instanciacao de objetos `Appointment` por meio do metodo `AppointmentFactory.createAppointment(data)`, gerando o identificador unico quando necessario e desacoplando o servico e o repositorio da criacao direta.

### 2.3. Strategy
- **Onde foi usado:** `src/patterns/PricingStrategy.ts` e `src/models/Appointment.ts`
- **Explicacao:** O calculo do valor final da consulta varia conforme o tipo de atendimento (*Routine*, *Emergency*, *Vaccination* e *FollowUp*). Cada regra foi isolada em uma estrategia propria (`RoutineStrategy`, `EmergencyStrategy`, `VaccinationStrategy` e `FollowUpStrategy`) selecionada pela classe `AppointmentPriceCalculator`.

### 2.4. Observer
- **Onde foi usado:** `src/patterns/EventBus.ts`, `src/services/AppointmentService.ts` e `src/server.ts`
- **Explicacao:** Sempre que uma consulta e criada, atualizada ou removida, o `AppointmentService` notifica o evento `record:changed` no `EventBus`. O ouvinte registrado em `server.ts` reage gravando o evento no historico de operacoes sem acoplar a logica de log ao servico.
