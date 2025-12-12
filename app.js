// Config
const WINDOW_MINUTES = 10;
const STORAGE_KEY = 'ag-evidences';

// State
let evidences = [];
let cart = [];
let orders = [];
const ORDERS_KEY = 'ag-orders';
let invoiceDirHandle = null;

// Elements
const tasksEl = document.getElementById('tasks');
let clockEl = document.querySelector('#clock span:last-child');
const menuGrid = document.getElementById('menu-grid');
const cartBox = document.getElementById('cart-box');
const menuActionsBox = document.getElementById('menu-actions');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const cartClearBtn = document.getElementById('cart-clear');
const cartCheckoutBtn = document.getElementById('cart-checkout');
const invoiceEl = document.getElementById('invoice');
const cedulaInput = document.getElementById('cedula-input');
const cedulaConfirm = document.getElementById('cedula-confirm');
const goActivities = document.getElementById('go-activities');
const goMenu = document.getElementById('go-menu');
const goCash = document.getElementById('go-cash');
const goHistory = document.getElementById('go-history');
const goReport = document.getElementById('go-report');
const activitiesSection = document.getElementById('activities-section');
const menuSection = document.getElementById('menu-section');
const cashSection = document.getElementById('cash-section');
const historySection = document.getElementById('history-section');
const adminSection = document.getElementById('admin-section');
const quickCard = document.getElementById('quick-card');
const ordersTodayEl = document.getElementById('orders-today');
const ordersListEl = document.getElementById('orders-list');
const cashTotalEl = document.getElementById('cash-total');
const cashCountEl = document.getElementById('cash-count');
const cashActualInput = document.getElementById('cash-actual');
const cashCalcBtn = document.getElementById('cash-calc');
const cashDiffEl = document.getElementById('cash-diff');
const cashBackBtn = document.getElementById('cash-back');
const pendingEvidencesEl = document.getElementById('pending-evidences');
const loginScreen = document.getElementById('login-screen');
const appShell = document.getElementById('app-shell');
const loginUserInput = document.getElementById('login-user');
const loginPassInput = document.getElementById('login-pass');
const loginSubmitBtn = document.getElementById('login-submit');
const loginError = document.getElementById('login-error');
const logoutBtn = document.getElementById('logout-btn');
const sessionUserLabel = document.getElementById('session-user');
const themeToggleBtns = [];
const cedulaError = document.getElementById('cedula-error');
const consumidorFinalBtn = document.getElementById('consumidor-final');
const cedulaResetBtn = document.getElementById('cedula-reset');
const backHomeMenuBtn = document.getElementById('back-home-menu');
const backHomeHistoryBtn = document.getElementById('back-home-history');
const backMenuHistoryBtn = document.getElementById('back-menu-history');
const backHomeActivitiesBtn = document.getElementById('back-home-activities');
const backHomeAdminBtn = document.getElementById('back-home-admin');
const adminTotalEl = document.getElementById('admin-total');
const adminOrdersEl = document.getElementById('admin-orders');
const adminTicketEl = document.getElementById('admin-ticket');
const adminComplianceEl = document.getElementById('admin-compliance');
const adminHourBars = document.getElementById('admin-hour-bars');
const adminTasksSummary = document.getElementById('admin-tasks-summary');
const adminTasksList = document.getElementById('admin-tasks-list');
const adminEvidDate = document.getElementById('admin-evid-date');
const adminEvidList = document.getElementById('admin-evid-list');
const adminSalesDate = document.getElementById('admin-sales-date');
const adminSalesList = document.getElementById('admin-sales-list');
const adminInventoryList = document.getElementById('admin-inventory');
const pinModal = document.getElementById('pin-modal');
const pinInput = document.getElementById('pin-input');
const pinSubmit = document.getElementById('pin-submit');
const pinCancel = document.getElementById('pin-cancel');
const loader = document.getElementById('loader');

// Data
const tasks = [
  { id: 'banos', name: 'Limpieza de baños', hour: 9, desc: 'Desinfección y reposición de insumos.' },
  { id: 'barrido', name: 'Barrido y piso', hour: 12, desc: 'Barrido y trapeado de salón y cocina.' },
  { id: 'otro', name: 'Otro local', hour: 15, desc: 'Revisión y limpieza del local alterno.' },
  { id: 'cierre', name: 'Cierre y superficies', hour: 18, desc: 'Desengrase, superficies y basura fuera.' }
];

const menuItems = [
  { id: 'combo1', name: 'Combo Alitas', desc: '6 alitas + papas + bebida', price: 9.99, icon: '🍗' },
  { id: 'combo2', name: 'Hamburguesa Grill', desc: 'Doble carne + queso', price: 8.5, icon: '🍔' },
  { id: 'combo3', name: 'Tenders', desc: '5 piezas + dip', price: 7.25, icon: '🍟' },
  { id: 'combo4', name: 'Parrilla mixta', desc: 'Res + pollo + chorizo', price: 12.9, icon: '🥩' },
  { id: 'combo5', name: 'Wrap BBQ', desc: 'Pollo BBQ y vegetales', price: 6.75, icon: '🌯' },
  { id: 'combo6', name: 'Bebida refill', desc: 'Gaseosa o té', price: 2.5, icon: '🥤' },
];

// Auth
const SESSION_KEY = 'ag-session-user';
const USERS = [
  { user: 'admin', pass: '1234', role: 'Admin' },
  { user: 'caja', pass: '1122', role: 'Caja' },
];
let appInitialized = false;
let currentUser = null;
const THEME_KEY = 'ag-theme';
const THEMES = ['sunrise'];
let currentTheme = THEMES[0];
const LOGIN_ERR_INVALID = 'Solo usa letras minusculas y numeros';
const LOGIN_ERR_BAD = 'Usuario o clave incorrectos';
const CASH_PIN = '12345';
let customerValidated = false;
let customerIdValue = '';

// Clock
function updateClock() {
  if (!clockEl) clockEl = document.querySelector('#clock span:last-child');
  if (!clockEl) return;
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  clockEl.textContent = `${hh}:${mm}:${ss}`;
  updateTaskButtons(now);
}

// Tasks UI
function renderTasks() {
  tasksEl.innerHTML = '';
  tasks.forEach(task => {
    const card = document.createElement('div');
    card.className = 'task';

    const head = document.createElement('div');
    head.className = 'task-head';
    const title = document.createElement('strong');
    title.textContent = task.name;
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.id = `badge-${task.id}`;
    badge.textContent = `${String(task.hour).padStart(2, '0')}:00`;
    head.append(title, badge);

    const desc = document.createElement('div');
    desc.textContent = task.desc;
    desc.style.color = 'rgba(45,45,45,0.7)';

    const status = document.createElement('span');
    status.className = 'status status-pendiente';
    status.id = `status-${task.id}`;
    status.textContent = 'Pendiente';
    const statusRow = document.createElement('div');
    statusRow.className = 'status-row';
    statusRow.append(status);

    const evidWrap = document.createElement('div');
    evidWrap.className = 'task-evidences';
    evidWrap.id = `evid-${task.id}`;
    const evidHint = document.createElement('p');
    evidHint.className = 'hint';
    evidHint.id = `evid-hint-${task.id}`;
    evidHint.textContent = 'Sin evidencias aún.';

    const btn = document.createElement('button');
    btn.id = `btn-${task.id}`;
    btn.textContent = 'Subir evidencia';
    btn.disabled = true;
    btn.className = 'btn btn-small';
    btn.addEventListener('click', () => triggerUpload(task));

    card.append(head, desc, statusRow, btn, evidHint, evidWrap);
    tasksEl.appendChild(card);
  });
}

function setStatus(el, type, label) {
  el.className = `status status-${type}`;
  el.textContent = label;
}

function updateTaskButtons(now) {
  tasks.forEach(task => {
    const btn = document.getElementById(`btn-${task.id}`);
    const badge = document.getElementById(`badge-${task.id}`);
    const status = document.getElementById(`status-${task.id}`);
    if (!btn || !badge || !status) return;

    const start = new Date(now);
    start.setHours(task.hour, 0, 0, 0);
    const end = new Date(start.getTime() + WINDOW_MINUTES * 60000);
    const hasEvidence = evidences.some(ev => ev.taskId === task.id && sameDay(ev.ts, start));

    const before = now < start;
    const within = now >= start && now <= end;
    const after = now > end;

    if (within) {
      btn.disabled = false;
      badge.classList.add('live');
      setStatus(status, hasEvidence ? 'subido' : 'pendiente', hasEvidence ? 'Subido (ventana abierta)' : 'Pendiente');
    } else {
      btn.disabled = true;
      badge.classList.remove('live');
      if (before) setStatus(status, 'pendiente', 'Pendiente');
      if (after && hasEvidence) setStatus(status, 'subido', 'Subido (ventana cerrada)');
      if (after && !hasEvidence) setStatus(status, 'atraso', 'Atraso / no subido');
    }
  });
}

// Evidences
function triggerUpload(task) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.capture = 'environment';
  input.multiple = true;
  input.onchange = e => handleFiles(e.target.files, task);
  input.click();
}

function handleFiles(files, task) {
  Array.from(files).forEach(file => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = e => addEvidence(e.target.result, file.name, task);
    reader.readAsDataURL(file);
  });
}

function addEvidence(dataUrl, filename, task) {
  const storedName = `${task.id}-${Date.now()}`;
  const now = new Date();
  evidences.unshift({
    taskId: task.id,
    taskName: task.name,
    filename: filename || storedName,
    storedName,
    dataUrl,
    ts: now.toISOString()
  });
  saveEvidences();
  renderTaskEvidence(task.id);
  updateSummaryTiles();
  updateTaskButtons(new Date());
}

function renderTaskEvidence(taskId) {
  const wrap = document.getElementById(`evid-${taskId}`);
  const hint = document.getElementById(`evid-hint-${taskId}`);
  if (!wrap || !hint) return;
  wrap.innerHTML = '';
  const items = evidences.filter(ev => ev.taskId === taskId && sameDay(ev.ts, new Date())).slice(0, 4);
  if (!items.length) {
    hint.style.display = 'block';
    return;
  }
  hint.style.display = 'none';
  items.forEach(ev => {
    const thumb = document.createElement('div');
    thumb.className = 'thumb';
    const img = document.createElement('img');
    img.src = ev.dataUrl;
    img.alt = ev.filename;
    const tag = document.createElement('span');
    tag.className = 'tag';
    const date = new Date(ev.ts);
    const time = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    tag.textContent = time;
    thumb.append(img, tag);
    wrap.append(thumb);
  });
}

function sameDay(ts, ref) {
  const d = new Date(ts);
  return d.getFullYear() === ref.getFullYear() && d.getMonth() === ref.getMonth() && d.getDate() === ref.getDate();
}

function saveEvidences() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(evidences)); }
  catch (err) { console.error('No se pudo guardar evidencias', err); }
}

function loadEvidences() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) evidences = JSON.parse(raw);
  } catch (err) { evidences = []; }
}

function pendingEvidencesToday() {
  const today = new Date();
  return tasks.filter(t => !evidences.some(ev => ev.taskId === t.id && sameDay(ev.ts, today))).length;
}

function adminSalesByHour() {
  const hours = Array(24).fill(0);
  orders.forEach(o => {
    const d = new Date(o.ts);
    if (sameDay(d, new Date())) {
      hours[d.getHours()] += o.total;
    }
  });
  return hours;
}

function renderAdminReport() {
  const today = new Date();
  const todays = orders.filter(o => sameDay(o.ts, today));
  const total = todays.reduce((sum, o) => sum + o.total, 0);
  const count = todays.length;
  const ticket = count ? total / count : 0;
  if (adminTotalEl) adminTotalEl.textContent = `$${total.toFixed(2)}`;
  if (adminOrdersEl) adminOrdersEl.textContent = count;
  if (adminTicketEl) adminTicketEl.textContent = `$${ticket.toFixed(2)}`;
  // Compliance
  const pending = pendingEvidencesToday();
  const compliancePct = tasks.length ? Math.round(((tasks.length - pending) / tasks.length) * 100) : 0;
  if (adminComplianceEl) adminComplianceEl.textContent = `${compliancePct}%`;

  // Bars per hour
  if (adminHourBars) {
    adminHourBars.innerHTML = '';
    const data = adminSalesByHour();
    const max = Math.max(...data, 1);
    data.forEach((val, hour) => {
      if (val === 0) return;
      const row = document.createElement('div');
      row.className = 'bar-row';
      const label = document.createElement('span');
      label.textContent = `${String(hour).padStart(2, '0')}:00`;
      const barWrap = document.createElement('div');
      barWrap.className = 'bar-wrap';
      const bar = document.createElement('div');
      bar.className = 'bar-fill';
      bar.style.width = `${(val / max) * 100}%`;
      bar.textContent = `$${val.toFixed(2)}`;
      barWrap.append(bar);
      row.append(label, barWrap);
      adminHourBars.append(row);
    });
    if (!adminHourBars.children.length) adminHourBars.innerHTML = '<p class="hint">Sin ventas registradas hoy.</p>';
  }

  // Tasks status
  if (adminTasksList && adminTasksSummary) {
    adminTasksList.innerHTML = '';
    const todayTasks = tasks.map(t => {
      const hasEvidence = evidences.some(ev => ev.taskId === t.id && sameDay(ev.ts, today));
      return { name: t.name, ok: hasEvidence };
    });
    todayTasks.forEach(t => {
      const pill = document.createElement('span');
      pill.className = `pill ${t.ok ? 'pill-ok' : 'pill-bad'}`;
      pill.textContent = t.name;
      adminTasksList.append(pill);
    });
    adminTasksSummary.textContent = `${tasks.length - pending} de ${tasks.length} completadas hoy`;
  }

  // Evidence by date
  if (adminEvidDate && !adminEvidDate.value) {
    adminEvidDate.valueAsDate = today;
  }
  renderAdminEvidence();
  renderAdminSalesByDate();
  renderInventoryRotation();
}

function renderAdminEvidence() {
  if (!adminEvidDate || !adminEvidList) return;
  adminEvidList.innerHTML = '';
  const selected = adminEvidDate.value ? new Date(adminEvidDate.value) : new Date();
  const evids = evidences.filter(ev => sameDay(ev.ts, selected));
  if (!evids.length) {
    adminEvidList.innerHTML = '<p class="hint">Sin evidencias para esta fecha.</p>';
    return;
  }
  evids.forEach(ev => {
    const card = document.createElement('div');
    card.className = 'evid-item';
    const head = document.createElement('header');
    const title = document.createElement('strong');
    title.textContent = ev.taskName;
    const time = document.createElement('span');
    const d = new Date(ev.ts);
    time.textContent = `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
    head.append(title, time);
    const img = document.createElement('img');
    img.src = ev.dataUrl;
    img.alt = ev.filename;
    card.append(head, img);
    card.addEventListener('click', () => card.classList.toggle('open'));
    adminEvidList.append(card);
  });
}

function renderAdminSalesByDate() {
  if (!adminSalesDate || !adminSalesList) return;
  adminSalesList.innerHTML = '';
  const selected = adminSalesDate.value ? new Date(adminSalesDate.value) : new Date();
  const list = orders.filter(o => sameDay(o.ts, selected));
  if (!list.length) {
    adminSalesList.innerHTML = '<p class="hint">Sin ventas para esta fecha.</p>';
    return;
  }
  const total = list.reduce((sum, o) => sum + o.total, 0);
  const count = list.length;
  const ticket = count ? total / count : 0;
  const summary = document.createElement('div');
  summary.className = 'sales-row';
  summary.innerHTML = `<strong>Total $${total.toFixed(2)}</strong><span>${count} pedidos · ticket $${ticket.toFixed(2)}</span>`;
  adminSalesList.append(summary);

  list.forEach(o => {
    const row = document.createElement('div');
    row.className = 'sales-row';
    const date = new Date(o.ts);
    const time = `${String(date.getHours()).padStart(2,'0')}:${String(date.getMinutes()).padStart(2,'0')}`;
    row.innerHTML = `<span>${o.folio} · ${time}</span><strong>$${o.total.toFixed(2)}</strong>`;
    adminSalesList.append(row);
  });
}

function renderInventoryRotation() {
  if (!adminInventoryList) return;
  adminInventoryList.innerHTML = '';
  // Sumar cantidades por item en todas las órdenes
  const agg = {};
  orders.forEach(o => {
    if (!Array.isArray(o.items)) return;
    o.items.forEach(it => {
      if (!agg[it.id]) agg[it.id] = { name: it.name, qty: 0 };
      agg[it.id].qty += it.qty || 0;
    });
  });
  const items = Object.values(agg).sort((a,b) => b.qty - a.qty);
  if (!items.length) {
    adminInventoryList.innerHTML = '<p class="hint">Aún no hay rotación registrada.</p>';
    return;
  }
  items.forEach(it => {
    const pill = document.createElement('span');
    pill.className = 'inventory-pill';
    pill.textContent = `${it.name} · ${it.qty} uds vendidas`;
    adminInventoryList.append(pill);
  });
}

// Orders
function saveOrders() {
  try { localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)); }
  catch (err) { console.error('No se pudo guardar pedidos', err); }
}
function loadOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (raw) orders = JSON.parse(raw);
  } catch (err) { orders = []; }
  updateOrdersCount();
  renderOrdersList();
}
function updateOrdersCount() {
  if (!ordersTodayEl) return;
  const today = new Date();
  const count = orders.filter(o => sameDay(o.ts, today)).length;
  ordersTodayEl.textContent = count;
  updateSummaryTiles();
  renderCashSummary();
}

function renderOrdersList() {
  if (!ordersListEl) return;
  ordersListEl.innerHTML = '';
  if (!orders.length) {
    ordersListEl.innerHTML = '<p class="hint">Sin facturas registradas.</p>';
    return;
  }
  orders.slice(0, 10).forEach(order => {
    const row = document.createElement('div');
    row.className = 'order-row';
    const info = document.createElement('div');
    info.className = 'order-info';
    const date = new Date(order.ts);
    const time = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    const folioEl = document.createElement('strong');
    folioEl.textContent = order.folio;
    const meta = document.createElement('span');
    meta.style.color = 'rgba(45,45,45,0.7)';
    const ced = order.cedula || 'sin cedula';
    meta.textContent = `Total $${order.total.toFixed(2)} · ${time} · ${ced}${order.tipo === 'editada' ? ' (editada)' : ''}`;
    info.append(folioEl, meta);
    const actions = document.createElement('div');
    actions.className = 'order-actions';
    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn-ghost';
    editBtn.textContent = 'Editar';
    editBtn.addEventListener('click', () => editOrder(order));
    actions.append(editBtn);
    row.append(info, actions);
    ordersListEl.append(row);
  });
}

function editOrder(order) {
  const newTotalStr = prompt('Nuevo total para la factura (solo número):', order.total.toFixed(2));
  if (newTotalStr === null) return;
  const newTotal = parseFloat(newTotalStr);
  if (Number.isNaN(newTotal)) return;
  const newCedula = (prompt('Cédula (dejar en blanco para mantener):', order.cedula || '') || order.cedula || '').replace(/[^0-9]/g, '');
  const date = new Date();
  const folio = `EDT-${date.getFullYear()}${String(date.getMonth()+1).padStart(2,'0')}${String(date.getDate()).padStart(2,'0')}-${Math.floor(Math.random()*900+100)}`;
  const edited = { folio, total: newTotal, ts: date.toISOString(), items: order.items, cedula: newCedula, tipo: 'editada', orig: order.folio };
  orders.unshift(edited);
  saveOrders();
  updateOrdersCount();
  renderOrdersList();
  invoiceEl.innerHTML = `<h4>Factura editada ${folio}</h4><div><strong>Origen:</strong> ${order.folio}</div><div><strong>Cédula:</strong> ${newCedula || 'no ingresada'}</div><div><strong>Total:</strong> $${newTotal.toFixed(2)}</div>`;
  notify('Factura editada registrada');
  saveInvoiceToFolder(edited);
}

function downloadLog(auto = false) {
  if (!orders.length) {
    if (!auto) notify('No hay facturas para exportar');
    return;
  }
  const lines = orders.map(o => {
    const date = new Date(o.ts);
    const iso = `${date.toISOString()}`;
    return `${iso} | ${o.folio} | total ${o.total.toFixed(2)} | cedula ${o.cedula || 'N/A'} | tipo ${o.tipo}${o.orig ? ' | orig ' + o.orig : ''}`;
  }).join('\n');
  const blob = new Blob([lines], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'facturas-log.txt';
  a.click();
  URL.revokeObjectURL(url);
  if (!auto) notify('Log TXT generado');
}

function renderCashSummary() {
  if (!cashTotalEl || !cashCountEl) return;
  const today = new Date();
  const todays = orders.filter(o => sameDay(o.ts, today));
  const total = todays.reduce((sum, o) => sum + o.total, 0);
  cashTotalEl.textContent = `$${total.toFixed(2)}`;
  cashCountEl.textContent = todays.length;
  // refresh diff if already entered
  calcCashDiff();
}

function updateSummaryTiles() {
  const today = new Date();
  const todays = orders.filter(o => sameDay(o.ts, today));
  if (pendingEvidencesEl) pendingEvidencesEl.textContent = pendingEvidencesToday();
}

function showCedulaError(msg) {
  if (!cedulaError) return;
  cedulaError.textContent = msg;
  cedulaError.style.display = 'block';
}
function hideCedulaError() {
  if (cedulaError) cedulaError.style.display = 'none';
}

function validateCustomerId(silent = false) {
  const raw = (cedulaInput?.value || '').trim();
  if (!raw) { if (!silent) showCedulaError('Ingresa un documento'); return { valid: false }; }
  const lower = raw.toLowerCase();
  if (lower === 'consumidor final' || lower === 'cf') {
    hideCedulaError();
    customerValidated = true;
    customerIdValue = 'consumidor final';
    cedulaInput.value = customerIdValue;
    return { valid: true, value: customerIdValue };
  }
  const digits = raw.replace(/[^0-9]/g, '');
  if (digits.length === 10 || digits.length === 13) {
    hideCedulaError();
    customerValidated = true;
    customerIdValue = digits;
    cedulaInput.value = digits;
    return { valid: true, value: digits };
  }
  if (/^[A-Za-z0-9]{6,12}$/.test(raw)) {
    const val = raw.toUpperCase();
    hideCedulaError();
    customerValidated = true;
    customerIdValue = val;
    cedulaInput.value = val;
    return { valid: true, value: val };
  }
  showCedulaError('Documento inválido (cédula/RUC/pasaporte o consumidor final)');
  return { valid: false };
}

function setMenuAccess(enabled) {
  const targets = [menuGrid, cartBox, menuActionsBox];
  targets.forEach(el => {
    if (!el) return;
    el.classList.toggle('hidden', !enabled);
  });
}

function calcCashDiff() {
  if (!cashActualInput || !cashDiffEl) return;
  cashDiffEl.classList.remove('positivo', 'negativo', 'neutro');
  const actual = parseFloat(cashActualInput.value || '0') || 0;
  const should = parseFloat((cashTotalEl.textContent || '$0').replace(/[^0-9.]/g, '')) || 0;
  const diff = actual - should;
  const positive = diff > 0;
  const neutral = diff === 0;
  const label = neutral ? '' : positive ? ' (+ sobra)' : ' (- falta)';
  cashDiffEl.textContent = `Diferencia: $${diff.toFixed(2)}${label}`;
  cashDiffEl.classList.add(neutral ? 'neutro' : positive ? 'positivo' : 'negativo');
}

async function saveInvoiceToFolder(order) {
  const content = buildInvoiceLogLine(order) + '\n';
  const filename = `factura-${order.cedula || 'sin-cedula'}-${order.folio}.txt`;
  if (window.showDirectoryPicker) {
    try {
      // Reutiliza la carpeta si ya fue elegida en esta sesión
      if (!invoiceDirHandle) {
        invoiceDirHandle = await window.showDirectoryPicker({ id: 'facturas-dir', mode: 'readwrite' });
      }
      // Usa la carpeta seleccionada; crea subcarpeta FACTURA si no existe
      const facturasHandle = await invoiceDirHandle.getDirectoryHandle('FACTURA', { create: true });
      const fileHandle = await facturasHandle.getFileHandle(filename, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(content);
      await writable.close();
      notify('Factura guardada en carpeta facturas');
      return;
    } catch (err) {
      console.warn('No se pudo guardar en carpeta facturas:', err);
    }
  }
  // fallback a descarga si no hay permisos
  downloadLog(true);
}

function buildInvoiceLogLine(order) {
  const date = new Date(order.ts);
  const iso = `${date.toISOString()}`;
  return `${iso} | ${order.folio} | total ${order.total.toFixed(2)} | cedula ${order.cedula || 'N/A'} | tipo ${order.tipo}${order.orig ? ' | orig ' + order.orig : ''}`;
}

function notify(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.position = 'fixed';
    toast.style.right = '16px';
    toast.style.top = '16px';
    toast.style.padding = '12px 14px';
    toast.style.background = '#2ECC71';
    toast.style.color = '#fff';
    toast.style.borderRadius = '10px';
    toast.style.boxShadow = '0 10px 24px rgba(0,0,0,0.12)';
    toast.style.zIndex = '20';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  setTimeout(() => { toast.style.opacity = '0'; }, 2200);
}

// Menu & cart
function renderMenu() {
  menuGrid.innerHTML = '';
  menuItems.forEach(item => {
    const card = document.createElement('div');
    card.className = 'menu-item';
    const icon = document.createElement('div');
    icon.className = 'icon';
    icon.textContent = item.icon;
    const badge = document.createElement('span');
    badge.id = `qty-${item.id}`;
    badge.className = 'qty-badge';
    badge.textContent = '0';
    icon.append(badge);
    const name = document.createElement('strong');
    name.textContent = item.name;
    const desc = document.createElement('small');
    desc.textContent = item.desc;
    const price = document.createElement('small');
    price.textContent = `$${item.price.toFixed(2)}`;
    const actions = document.createElement('div');
    actions.className = 'menu-actions';
    const addBtn = document.createElement('button');
    addBtn.textContent = 'Agregar';
    addBtn.className = 'btn btn-small';
    addBtn.addEventListener('click', () => addToCart(item.id));
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Quitar';
    removeBtn.className = 'btn btn-small remove-btn hidden';
    removeBtn.setAttribute('data-id', item.id);
    removeBtn.addEventListener('click', () => removeFromCart(item.id));
    actions.append(addBtn, removeBtn);
    card.append(icon, name, desc, price, actions);
    menuGrid.appendChild(card);
  });
  updateMenuBadges();
}

function addToCart(itemId) {
  if (!customerValidated) {
    showCedulaError('Ingresa cédula, RUC, pasaporte o consumidor final antes de ordenar.');
    showSection('menu');
    cedulaInput?.focus();
    return;
  }
  const found = cart.find(c => c.id === itemId);
  if (found) found.qty += 1;
  else {
    const item = menuItems.find(m => m.id === itemId);
    if (!item) return;
    cart.push({ ...item, qty: 1 });
  }
  renderCart();
  updateRemoveButton(itemId, true);
}

function removeFromCart(itemId) {
  const idx = cart.findIndex(c => c.id === itemId);
  if (idx === -1) return;
  if (cart[idx].qty > 1) {
    cart[idx].qty -= 1;
  } else {
    cart.splice(idx, 1);
  }
  renderCart();
  updateMenuBadges();
  updateRemoveButton(itemId, false);
}

function renderCart() {
  cartItemsEl.innerHTML = '';
  if (!cart.length) {
    cartItemsEl.innerHTML = '<p class="hint">Carrito vacío.</p>';
    cartTotalEl.textContent = '$0.00';
    invoiceEl.innerHTML = '';
    updateOrdersCount();
    updateMenuBadges();
    return;
  }
  let total = 0;
  cart.forEach(item => {
    const row = document.createElement('div');
    row.className = 'cart-item';
    const label = document.createElement('span');
    label.textContent = `${item.name} x${item.qty}`;
    const price = document.createElement('strong');
    const sub = item.price * item.qty;
    total += sub;
    price.textContent = `$${sub.toFixed(2)}`;
    const removeBtn = document.createElement('button');
    removeBtn.textContent = '×';
    removeBtn.addEventListener('click', () => removeFromCart(item.id));
    row.append(label, price, removeBtn);
    cartItemsEl.appendChild(row);
  });
  cartTotalEl.textContent = `$${total.toFixed(2)}`;
  updateMenuBadges();
}

function generateInvoice() {
  const cedulaValid = validateCustomerId(false);
  if (!cedulaValid.valid) return;
  const cedula = cedulaValid.value;
  if (!cart.length) {
    invoiceEl.innerHTML = '<p class="hint">Agrega productos antes de facturar.</p>';
    return;
  }
  const date = new Date();
  const folio = `FAC-${date.getFullYear()}${String(date.getMonth()+1).padStart(2,'0')}${String(date.getDate()).padStart(2,'0')}-${Math.floor(Math.random()*900+100)}`;
  let total = 0;
  const lines = cart.map(item => {
    const sub = item.price * item.qty;
    total += sub;
    return { id: item.id, name: item.name, qty: item.qty, sub };
  });
  invoiceEl.innerHTML = '';
  const title = document.createElement('h4');
  title.textContent = `Factura ${folio}`;
  const cliente = document.createElement('div');
  cliente.innerHTML = `<strong>Cedula:</strong> ${cedula || 'no ingresada'}`;
  const list = document.createElement('div');
  lines.forEach(line => {
    const row = document.createElement('div');
    row.textContent = `${line.name} x${line.qty} - $${line.sub.toFixed(2)}`;
    list.appendChild(row);
  });
  const totalEl = document.createElement('strong');
  totalEl.textContent = `Total: $${total.toFixed(2)}`;
  invoiceEl.append(title, cliente, list, totalEl);

  // registrar pedido
  const order = { folio, total, ts: date.toISOString(), items: lines, cedula, tipo: 'nueva', orig: null };
  orders.unshift(order);
  saveOrders();
  updateOrdersCount();
  renderOrdersList();
  notify('Factura generada correctamente');
  saveInvoiceToFolder(order);
  cart = [];
  renderCart();
}

// Navigation
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function showSection(section) {
  // Home: solo accesos rápidos visibles
  if (!section) {
    quickCard.classList.remove('hidden');
    activitiesSection.classList.add('hidden');
    menuSection.classList.add('hidden');
    cashSection.classList.add('hidden');
    historySection.classList.add('hidden');
    adminSection.classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  // Pantalla individual: ocultar accesos y mostrar solo la sección elegida
  quickCard.classList.add('hidden');
  activitiesSection.classList.add('hidden');
  menuSection.classList.add('hidden');
  cashSection.classList.add('hidden');
  historySection.classList.add('hidden');
    adminSection.classList.add('hidden');

  if (section === 'activities') {
    activitiesSection.classList.remove('hidden');
    scrollToSection('activities-section');
  } else if (section === 'menu') {
    menuSection.classList.remove('hidden');
    setMenuAccess(customerValidated);
    scrollToSection('menu-section');
  } else if (section === 'cash') {
    cashSection.classList.remove('hidden');
    renderCashSummary();
    scrollToSection('cash-section');
  } else if (section === 'history') {
    historySection.classList.remove('hidden');
    renderOrdersList();
    scrollToSection('history-section');
  } else if (section === 'admin') {
    adminSection.classList.remove('hidden');
    renderAdminReport();
    scrollToSection('admin-section');
  }
}

function initApp() {
  if (appInitialized) return;
  appInitialized = true;
  loadEvidences();
  // Limpia evidencias previas; se podrán subir nuevas a partir de ahora
  evidences = [];
  saveEvidences();
  loadOrders();
  renderTasks();
  tasks.forEach(t => renderTaskEvidence(t.id));
  renderMenu();
  renderCart();
  setMenuAccess(false);
  updateClock();
  setInterval(updateClock, 1000);

  if (cartClearBtn) cartClearBtn.addEventListener('click', () => { cart = []; renderCart(); invoiceEl.innerHTML = ''; });
  if (cartCheckoutBtn) cartCheckoutBtn.addEventListener('click', generateInvoice);
  if (cedulaConfirm) cedulaConfirm.addEventListener('click', () => {
    const res = validateCustomerId();
    if (!res.valid) return;
    setMenuAccess(true);
    showSection('menu');
  });
  if (consumidorFinalBtn) consumidorFinalBtn.addEventListener('click', () => {
    cedulaInput.value = 'consumidor final';
    const res = validateCustomerId();
    if (!res.valid) return;
    setMenuAccess(true);
    showSection('menu');
  });
  if (cedulaInput) cedulaInput.addEventListener('input', () => { hideCedulaError(); customerValidated = false; });
  if (cedulaResetBtn) cedulaResetBtn.addEventListener('click', () => {
    customerValidated = false;
    customerIdValue = '';
    if (cedulaInput) cedulaInput.value = '';
    hideCedulaError();
    setMenuAccess(false);
    showSection('menu');
    cedulaInput?.focus();
  });
  if (goActivities) goActivities.addEventListener('click', () => showSection('activities'));
  if (goMenu) goMenu.addEventListener('click', () => {
    if (!customerValidated) {
      showSection('menu');
      showCedulaError('Ingresa documento antes de ordenar.');
      cedulaInput?.focus();
      return;
    }
    showSection('menu');
  });
  if (goCash) goCash.addEventListener('click', async () => {
    const ok = await askCashPin();
    if (ok) showSection('cash');
  });
  if (goHistory) goHistory.addEventListener('click', () => showSection('history'));
  if (goReport) goReport.addEventListener('click', () => showSection('admin'));
  if (backHomeMenuBtn) backHomeMenuBtn.addEventListener('click', () => showSection(null));
  if (backHomeHistoryBtn) backHomeHistoryBtn.addEventListener('click', () => showSection(null));
  if (backMenuHistoryBtn) backMenuHistoryBtn.addEventListener('click', () => showSection('menu'));
  if (backHomeActivitiesBtn) backHomeActivitiesBtn.addEventListener('click', () => showSection(null));
  if (backHomeAdminBtn) backHomeAdminBtn.addEventListener('click', () => showSection(null));
  if (cashCalcBtn) cashCalcBtn.addEventListener('click', calcCashDiff);
  if (cashBackBtn) cashBackBtn.addEventListener('click', () => showSection(null));
  updateSummaryTiles();
}

function saveSession(user) {
  try { localStorage.setItem(SESSION_KEY, JSON.stringify(user)); }
  catch (err) { console.warn('No se pudo guardar sesion', err); }
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.warn('No se pudo leer sesion', err);
  }
  return null;
}

function clearSession() {
  try { localStorage.removeItem(SESSION_KEY); } catch (err) {}
}

function showDashboard(user) {
  currentUser = user;
  if (sessionUserLabel) sessionUserLabel.textContent = `Sesion: ${user.user} (${user.role})`;
  if (loginScreen) loginScreen.classList.add('hidden');
  if (appShell) appShell.classList.remove('hidden');
  updateAdminAccess();
  initApp();
  showSection(null);
}

function handleLogin() {
  if (!loginUserInput || !loginPassInput) return;
  const rawUser = loginUserInput.value || '';
  const rawPass = loginPassInput.value || '';
  const username = sanitizeCredential(rawUser);
  const password = sanitizeCredential(rawPass);
  if (rawUser !== username || rawPass !== password || !username || !password) {
    showLoginError(LOGIN_ERR_INVALID);
    loginUserInput.value = username;
    loginPassInput.value = password;
    return;
  }
  toggleLoader(true);
  const found = USERS.find(u => u.user === username && u.pass === password);
  if (!found) {
    showLoginError(LOGIN_ERR_BAD);
    toggleLoader(false);
    return;
  }
  setTimeout(() => {
    clearLoginError();
    saveSession(found);
    showDashboard(found);
    toggleLoader(false);
  }, 300);
}

function restoreSession() {
  const saved = loadSession();
  if (saved) {
    showDashboard(saved);
  } else {
    if (loginScreen) loginScreen.classList.remove('hidden');
    if (appShell) appShell.classList.add('hidden');
  }
}

function logout() {
  clearSession();
  currentUser = null;
  customerValidated = false;
  customerIdValue = '';
  if (sessionUserLabel) sessionUserLabel.textContent = 'Sesion cerrada';
  if (loginScreen) loginScreen.classList.remove('hidden');
  if (appShell) appShell.classList.add('hidden');
  if (loginUserInput) loginUserInput.value = '';
  if (loginPassInput) loginPassInput.value = '';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function applyTheme(theme) {
  currentTheme = theme;
  document.body.classList.remove('night', 'oasis', 'sunrise');
  document.body.classList.add(theme);
  try { localStorage.setItem(THEME_KEY, theme); } catch (err) {}
  themeToggleBtns.forEach(btn => { btn.textContent = `Fondo: ${theme}`; });
}

function nextTheme() {
  const idx = THEMES.indexOf(currentTheme);
  const next = THEMES[(idx + 1) % THEMES.length];
  applyTheme(next);
}

function loadTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved && THEMES.includes(saved)) {
      applyTheme(saved);
      return;
    }
  } catch (err) {}
  applyTheme(currentTheme);
}

function sanitizeCredential(str) {
  return (str || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function showLoginError(msg) {
  if (!loginError) return;
  loginError.textContent = msg;
  loginError.style.display = 'block';
}

function clearLoginError() {
  if (loginError) loginError.style.display = 'none';
}

function updateAdminAccess() {
  if (!currentUser) return;
  const isAdmin = currentUser.role === 'Admin';
  if (goReport) goReport.classList.toggle('hidden', !isAdmin);
}

function toggleLoader(show) {
  if (!loader) return;
  loader.classList.toggle('hidden', !show);
}

function askCashPin() {
  return new Promise(resolve => {
    if (!pinModal || !pinInput || !pinSubmit || !pinCancel) return resolve(false);
    const clean = () => {
      pinModal.classList.add('hidden');
      pinSubmit.removeEventListener('click', onSubmit);
      pinCancel.removeEventListener('click', onCancel);
      pinInput.removeEventListener('keydown', onKey);
      pinModal.removeEventListener('click', onBackdrop);
    };
    const onSubmit = () => {
      const val = (pinInput.value || '').replace(/[^0-9]/g, '');
      pinInput.value = val;
      if (val === CASH_PIN) {
        clean();
        resolve(true);
      } else {
        notify('PIN incorrecto');
      }
    };
    const onCancel = () => { clean(); resolve(false); };
    const onKey = (e) => {
      if (e.key === 'Enter') onSubmit();
      if (e.key === 'Escape') onCancel();
    };
    const onBackdrop = (e) => { if (e.target === pinModal) onCancel(); };

    pinSubmit.addEventListener('click', onSubmit);
    pinCancel.addEventListener('click', onCancel);
    pinInput.addEventListener('keydown', onKey);
    pinModal.addEventListener('click', onBackdrop);

    pinInput.value = '';
    pinModal.classList.remove('hidden');
    pinInput.focus();
  });
}

function boot() {
  if (loginSubmitBtn) loginSubmitBtn.addEventListener('click', handleLogin);
  if (loginPassInput) loginPassInput.addEventListener('keydown', e => { if (e.key === 'Enter') handleLogin(); });
  if (loginUserInput) loginUserInput.addEventListener('input', () => { clearLoginError(); loginUserInput.value = sanitizeCredential(loginUserInput.value); });
  if (loginPassInput) loginPassInput.addEventListener('input', () => { clearLoginError(); loginPassInput.value = sanitizeCredential(loginPassInput.value); });
  if (logoutBtn) logoutBtn.addEventListener('click', logout);
  if (themeToggleBtns.length) themeToggleBtns.forEach(btn => btn.addEventListener('click', nextTheme));
  if (adminEvidDate) adminEvidDate.addEventListener('change', renderAdminEvidence);
  if (adminSalesDate) adminSalesDate.addEventListener('change', renderAdminSalesByDate);
  loadTheme();
  restoreSession();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
function updateMenuBadges() {
  menuItems.forEach(item => {
    const badge = document.getElementById(`qty-${item.id}`);
    const removeBtn = document.querySelector(`.remove-btn[data-id="${item.id}"]`);
    if (!badge) return;
    const found = cart.find(c => c.id === item.id);
    if (found && found.qty > 0) {
      badge.textContent = found.qty;
      badge.classList.add('show');
      if (removeBtn) removeBtn.classList.remove('hidden');
    } else {
      badge.textContent = '0';
      badge.classList.remove('show');
      if (removeBtn) removeBtn.classList.add('hidden');
    }
  });
}

function updateRemoveButton(itemId, added) {
  const btn = document.querySelector(`.remove-btn[data-id="${itemId}"]`);
  if (!btn) return;
  const found = cart.find(c => c.id === itemId && c.qty > 0);
  if (found || added) {
    btn.classList.remove('hidden');
  } else {
    btn.classList.add('hidden');
  }
}
