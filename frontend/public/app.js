const { APPOINTMENT_API_URL, AUDIT_API_URL } = window.APP_CONFIG;

const state = {
  appointments: []
};

const TYPE_LABELS = {
  Routine: 'Rotina',
  Emergency: 'Emergencia',
  Vaccination: 'Vacinacao',
  FollowUp: 'Retorno'
};

const STATUS_LABELS = {
  Scheduled: 'Agendada',
  InProgress: 'Em andamento',
  Completed: 'Concluida',
  Cancelled: 'Cancelada'
};

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'Request failed.');
  }
  return data;
}

function showAlert(message, type = 'sucesso') {
  const el = document.getElementById('alert-box');
  el.textContent = message;
  el.className = `alerta ${type}`;
  setTimeout(() => {
    el.className = 'alerta oculto';
  }, 4000);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text ?? '';
  return div.innerHTML;
}

function formatDateTime(value) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
}

function formatCurrency(value) {
  return Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

document.querySelectorAll('.aba').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.aba').forEach((b) => b.classList.remove('ativa'));
    document.querySelectorAll('.painel').forEach((p) => p.classList.remove('ativa'));
    button.classList.add('ativa');
    document.getElementById(`sec-${button.dataset.aba}`).classList.add('ativa');

    if (button.dataset.aba === 'logs') {
      loadLogs();
    }
  });
});

async function loadAppointments(filter = '') {
  state.appointments = await request(`${APPOINTMENT_API_URL}?q=${encodeURIComponent(filter)}`);
  const tbody = document.getElementById('appointments-table');

  if (state.appointments.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" class="vazio">Nenhuma consulta encontrada.</td></tr>';
    return;
  }

  tbody.innerHTML = state.appointments
    .map(
      (item) => `
    <tr>
      <td>${formatDateTime(item.dateTime)}</td>
      <td>${escapeHtml(item.petName)}</td>
      <td>${escapeHtml(item.ownerName)}</td>
      <td>${escapeHtml(item.veterinarian)}</td>
      <td>${escapeHtml(TYPE_LABELS[item.type] || item.type)}</td>
      <td><span class="badge">${escapeHtml(STATUS_LABELS[item.status] || item.status)}</span></td>
      <td>${formatCurrency(item.finalPrice)}</td>
      <td class="col-acoes">
        <div class="grupo-acoes">
          <button class="btn secundario pequeno" onclick="editAppointment('${item.id}')">Editar</button>
          <button class="btn perigo pequeno" onclick="deleteAppointment('${item.id}')">Excluir</button>
        </div>
      </td>
    </tr>`
    )
    .join('');
}

async function loadLogs() {
  const logs = await request(AUDIT_API_URL);
  const tbody = document.getElementById('logs-table');

  if (logs.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" class="vazio">Nenhuma operacao registrada.</td></tr>';
    return;
  }

  tbody.innerHTML = logs
    .map(
      (log) => `
    <tr>
      <td>${formatDateTime(log.timestamp)}</td>
      <td>${escapeHtml(log.entity)}</td>
      <td>${escapeHtml(log.action)}</td>
      <td>${escapeHtml(log.description)}</td>
    </tr>`
    )
    .join('');
}

const appointmentForm = document.getElementById('appointment-form');
document.getElementById('btn-new-appointment').addEventListener('click', () => {
  appointmentForm.reset();
  document.getElementById('appointment-id').value = '';
  document.getElementById('base-price').value = '150';
  appointmentForm.classList.remove('oculto');
});
document.getElementById('cancel-appointment').addEventListener('click', () => {
  appointmentForm.classList.add('oculto');
});

appointmentForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('appointment-id').value;
  const payload = {
    petName: document.getElementById('pet-name').value,
    ownerName: document.getElementById('owner-name').value,
    veterinarian: document.getElementById('veterinarian').value,
    dateTime: document.getElementById('date-time').value,
    type: document.getElementById('appointment-type').value,
    status: document.getElementById('appointment-status').value,
    basePrice: Number(document.getElementById('base-price').value),
    notes: document.getElementById('notes').value
  };

  try {
    if (id) {
      await request(`${APPOINTMENT_API_URL}/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
      showAlert('Consulta atualizada com sucesso.');
    } else {
      await request(APPOINTMENT_API_URL, { method: 'POST', body: JSON.stringify(payload) });
      showAlert('Consulta agendada com sucesso.');
    }
    appointmentForm.classList.add('oculto');
    await loadAppointments();
  } catch (error) {
    showAlert(error.message, 'erro');
  }
});

window.editAppointment = (id) => {
  const item = state.appointments.find((entry) => entry.id === id);
  if (!item) return;
  document.getElementById('appointment-id').value = item.id;
  document.getElementById('pet-name').value = item.petName;
  document.getElementById('owner-name').value = item.ownerName;
  document.getElementById('veterinarian').value = item.veterinarian;
  document.getElementById('date-time').value = item.dateTime;
  document.getElementById('appointment-type').value = item.type;
  document.getElementById('appointment-status').value = item.status;
  document.getElementById('base-price').value = item.basePrice;
  document.getElementById('notes').value = item.notes;
  appointmentForm.classList.remove('oculto');
};

window.deleteAppointment = async (id) => {
  if (!confirm('Deseja realmente excluir esta consulta?')) return;
  try {
    await request(`${APPOINTMENT_API_URL}/${id}`, { method: 'DELETE' });
    showAlert('Consulta excluida com sucesso.');
    await loadAppointments();
  } catch (error) {
    showAlert(error.message, 'erro');
  }
};

document.getElementById('search-appointments').addEventListener('input', (e) => {
  loadAppointments(e.target.value);
});

loadAppointments();
