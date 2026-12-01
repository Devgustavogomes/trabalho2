# Documento Simplificado de Descricao do Sistema

**Disciplina:** Projeto e Arquitetura de Sistemas  
**Professor:** Americo Sampaio  
**Sistema:** Clinica Vet - Agendamento de Consultas Veterinarias  

---

## 1. Proposito do Sistema

O **Clinica Vet** e um sistema web desenvolvido para auxiliar clinicas veterinarias no controle e agendamento de consultas. O objetivo principal e centralizar o registro dos atendimentos realizados, substituindo anotacoes manuais em papel ou planilhas isoladas.

Com o sistema, a equipe da clinica consegue cadastrar novas consultas com os dados do pet, do tutor e do veterinario responsavel, acompanhar o andamento de cada atendimento e calcular automaticamente o valor final da consulta conforme o tipo de procedimento.

---

## 2. Principais Usuarios

- **Recepcionista / Atendente:** responsavel por agendar novas consultas, buscar horarios por pet, tutor ou veterinario, atualizar informacoes de contato e registrar cancelamentos.
- **Medico Veterinario:** utiliza o sistema para consultar a lista de atendimentos do dia, atualizar o status da consulta (*Agendada*, *Em andamento*, *Concluida*, *Cancelada*) e registrar observacoes clinicas.
- **Gestor da Clinica:** acompanha os atendimentos registrados, os valores finais calculados por tipo de consulta e o historico de operacoes efetuadas no sistema.

---

## 3. Principais Funcionalidades

O sistema implementa o cadastro completo (**CRUD**: Create, Read, Update e Delete) de **Consultas Veterinarias**, alem de um painel de historico de operacoes:

- **Cadastro de Consulta (Create):** permite registrar uma nova consulta informando nome do pet, nome do tutor, veterinario responsavel, data/hora, tipo de atendimento, status, valor base e observacoes.
- **Listagem e Busca (Read):** exibe todas as consultas cadastradas em tabela e permite filtrar em tempo real por pet, tutor, veterinario, tipo ou status.
- **Calculo Automatico de Valor:** calcula o valor final automaticamente de acordo com o tipo de atendimento:
  - **Rotina:** 100% do valor base.
  - **Emergencia:** acrescimo de 50% sobre o valor base.
  - **Vacinacao:** desconto de 20% sobre o valor base.
  - **Retorno:** isento de cobranca (R$ 0,00).
- **Edicao (Update):** permite alterar qualquer dado da consulta, incluindo mudanca de status e recalculo automatico do valor final caso o tipo ou valor base seja alterado.
- **Exclusao (Delete):** remove um agendamento mediante confirmacao do usuario.
- **Historico de Operacoes:** registra automaticamente as acoes de criacao, atualizacao e exclusao realizadas no cadastro de consultas.
