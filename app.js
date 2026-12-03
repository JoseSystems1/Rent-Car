/* =========================================================
   Rent Car — lógica de la aplicación (Supabase)
   Base de datos, fotos y sesión del admin en Supabase.
   Los cambios se ven en tiempo real en todos los navegadores.
   ========================================================= */

/* ---------- Íconos SVG ---------- */
const ICONS = {
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  gear: '<circle cx="5" cy="5" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="12" cy="19" r="2"/><path d="M5 7v10M12 7v10M19 7v5H5"/>',
  fuel: '<path d="M3 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18"/><path d="M2 22h14M3 10h12"/><path d="M15 13h2a2 2 0 0 1 2 2v3a1.5 1.5 0 0 0 3 0V9l-3-3"/>',
  bag: '<rect x="4" y="7" width="16" height="14" rx="2"/><path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/><path d="M8 21V7M16 21V7"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  chevL: '<polyline points="15 18 9 12 15 6"/>',
  chevR: '<polyline points="9 18 15 12 9 6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  expand: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><path d="M21 3l-7 7M3 21l7-7"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  whatsapp: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9 10c.5 2 2 3.5 4 4l1.2-1.2 2 .8-.4 1.6c-3.5.3-7.2-3.4-6.9-6.9l1.6-.4.8 2z"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4h6v2"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  star: '<polygon points="12 2 15 9 22 9 16.5 14 18.5 21 12 17 5.5 21 7.5 14 2 9 9 9"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'
};
const ic = name => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
function paintIcons(root = document) {
  root.querySelectorAll('i[data-ic]').forEach(el => { if (!el.dataset.done) { el.innerHTML = ic(el.dataset.ic); el.dataset.done = 1; } });
}

/* ---------- Supabase: CONFIGURACIÓN ----------
   Supabase > Project Settings > API
     - Project URL       -> SUPABASE_URL
     - anon / public key -> SUPABASE_ANON_KEY
   La clave "anon" es pública (la seguridad la dan las reglas RLS).
   NUNCA pongas aquí la clave "service_role".
   ADMIN_DOMAIN: el admin entra con un usuario (ej: "admin") y por
   dentro se usa admin@rentcar-admin.com. Crea el usuario en Supabase
   con ese correo interno.
------------------------------------------------ */
const CFG = {
  SUPABASE_URL: 'https://sivddmwjxrzqhnbkodbd.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_Ea-wgQ2J_sTnfcicmE4CgQ_q4FFAQ-7',
  ADMIN_DOMAIN: 'rentcar-admin.com'
};
const configured = CFG.SUPABASE_URL && !CFG.SUPABASE_URL.includes('TU-PROYECTO') && CFG.SUPABASE_ANON_KEY && CFG.SUPABASE_ANON_KEY !== 'TU_ANON_KEY';
const sb = configured && window.supabase ? window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY) : null;
const BUCKET = 'car-photos';

/* ---------- Estado ---------- */
let cars = [];          // vehículos (el admin ve también los inactivos)
let slots = [];         // días ocupados: { code, carId, start, end }
let bookings = [];      // todas las reservas (solo admin)
let bookingCache = {};  // reservas vistas por el cliente (por código)
let settings = {};
let isAdmin = false;

/* ---------- Conversión BD <-> app ---------- */
const carFromDb = r => ({
  id: r.id, brand: r.brand, model: r.model, year: r.year, category: r.category, price: Number(r.price),
  seats: r.seats, trans: r.trans, fuel: r.fuel, bags: r.bags, active: r.active,
  desc: r.description || '', features: r.features || [], photos: r.photos || []
});
const carToDb = c => ({
  brand: c.brand, model: c.model, year: c.year, category: c.category, price: c.price, seats: c.seats,
  trans: c.trans, fuel: c.fuel, bags: c.bags, active: c.active, description: c.desc, features: c.features, photos: c.photos
});
const bookingFromDb = r => ({
  code: r.code, carId: r.car_id, start: r.start_date, end: r.end_date, time: r.pickup_time, place: r.place,
  name: r.name, email: r.email, phone: r.phone, extras: r.extras || {}, total: Number(r.total),
  status: r.status, created: r.created_at
});
const errMsg = e => (e && (e.message || e.error_description)) || 'Ocurrió un error';

/* ---------- Carga de datos ---------- */
async function loadCars() {
  const { data, error } = await sb.from('cars').select('*').order('created_at');
  if (error) return toast('Error cargando vehículos: ' + errMsg(error), true);
  cars = data.map(carFromDb);
}
async function loadSlots() {
  const { data, error } = await sb.from('booking_slots').select('*');
  if (error) return;
  slots = data.map(r => ({ code: r.code, carId: r.car_id, start: r.start_date, end: r.end_date }));
}
async function loadSettings() {
  const { data } = await sb.from('settings').select('*').eq('id', 1).maybeSingle();
  settings = data || {};
}
async function loadBookings() {
  if (!isAdmin) { bookings = []; return; }
  const { data, error } = await sb.from('bookings').select('*').order('created_at', { ascending: false });
  if (error) return toast('Error cargando reservas: ' + errMsg(error), true);
  bookings = data.map(bookingFromDb);
  bookings.forEach(b => bookingCache[b.code] = b);
}

/* ---------- Tiempo real ---------- */
const debounce = (fn, ms = 250) => { let t; return () => { clearTimeout(t); t = setTimeout(fn, ms); }; };
const onCarsChange = debounce(async () => { await loadCars(); fillCategories(); renderCatalog(); updateHero(); if (isAdmin) renderAdmin(); refreshOpenCar(); });
const onSlotsChange = debounce(async () => { await loadSlots(); renderCatalog(); refreshOpenCar(); if (isAdmin) renderAdmin(); });
const onBookingsChange = debounce(async () => { if (isAdmin) { await loadBookings(); renderAdmin(); } });
const onSettingsChange = debounce(async () => { await loadSettings(); renderContact(); });

function subscribeRealtime() {
  sb.channel('rentcar-live')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'cars' }, onCarsChange)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'booking_slots' }, onSlotsChange)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'bookings' }, onBookingsChange)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'settings' }, onSettingsChange)
    .subscribe();
  // Respaldo: refresca la disponibilidad cada minuto
  setInterval(() => { if (!document.hidden) onSlotsChange(); }, 60000);
}

// Si el cliente tiene abierto un vehículo y cambia algo, actualiza el calendario
function refreshOpenCar() {
  if (!currentCar || !$('#carModal').classList.contains('open')) return;
  const fresh = cars.find(c => c.id === currentCar.id);
  if (!fresh || (!fresh.active && !isAdmin)) { closeModal($('#carModal')); toast('Este vehículo ya no está disponible', true); return; }
  currentCar = fresh;
  renderCalendar(); updateSummary();
}

/* ---------- Constantes de precio (deben coincidir con supabase.sql) ---------- */
const SLIDE_MS = 7000;
const EXTRAS = { insurance: 15, gps: 5, child: 7 };
const EXTRA_NAMES = { insurance: 'Seguro full cobertura', gps: 'GPS', child: 'Asiento para niño' };
const DELIVERY_FEE = 25;
const DEPOSIT = 200;
const TAX = 0.18;

/* ---------- Utilidades ---------- */
function toISO(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function parseISO(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
function daysBetween(a, b) { return Math.round((parseISO(b) - parseISO(a)) / 86400000); }
function fmtDate(s) { return parseISO(s).toLocaleDateString('es-DO', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }); }
const shortDate = s => parseISO(s).toLocaleDateString('es-DO', { day: 'numeric', month: 'short' });
const money = n => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const todayISO = () => toISO(new Date());
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const carName = c => `${c.brand} ${c.model}`;
function busy(btn, on, label) {
  if (!btn) return;
  if (on) { btn.dataset.label = btn.innerHTML; btn.disabled = true; btn.textContent = label || 'Guardando...'; }
  else { btn.disabled = false; if (btn.dataset.label) btn.innerHTML = btn.dataset.label; }
}

/* ---------- Contacto ---------- */
const waDigits = () => String(settings.whatsapp || '').replace(/\D/g, '');
function waLink(text = settings.message) { return waDigits() ? `https://wa.me/${waDigits()}?text=${encodeURIComponent(text || '')}` : ''; }
function mailLink(subject = 'Consulta de alquiler', body = '') {
  return settings.email ? `mailto:${settings.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` : '';
}
const telLink = () => settings.phone ? `tel:${String(settings.phone).replace(/[^\d+]/g, '')}` : '';

function renderContact() {
  const company = settings.company || 'Rent Car';
  document.title = `${company} | Reserva tu vehículo`;
  $('#brandName').textContent = company;
  $('#footerBrand').textContent = company;
  $('.logo-mark').textContent = company.trim()[0].toUpperCase();
  $('#footerAddress').textContent = settings.address || '';

  const top = [];
  if (settings.phone) top.push(`<a href="${telLink()}">${ic('phone')} ${esc(settings.phone)}</a>`);
  if (settings.email) top.push(`<a href="${mailLink()}">${ic('mail')} ${esc(settings.email)}</a>`);
  if (settings.hours) top.push(`<span>${ic('clock')} ${esc(settings.hours)}</span>`);
  $('#topbar').innerHTML = top.join('');

  const cards = [];
  if (waDigits()) cards.push(['whatsapp', 'WhatsApp', '+' + waDigits(), waLink()]);
  if (settings.phone) cards.push(['phone', 'Llámanos', settings.phone, telLink()]);
  if (settings.email) cards.push(['mail', 'Correo', settings.email, mailLink()]);
  if (settings.address) cards.push(['pin', 'Dirección', settings.address, '']);
  if (settings.hours) cards.push(['clock', 'Horario', settings.hours, '']);
  $('#contactCards').innerHTML = cards.map(([icon, label, value, href]) => {
    const open = href ? `a href="${esc(href)}" ${href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}` : 'div';
    return `<${open} class="contact-card"><span class="cc-icon">${ic(icon)}</span><div><small>${label}</small><strong>${esc(value)}</strong></div></${href ? 'a' : 'div'}>`;
  }).join('') || '<p class="muted">Aún no hay datos de contacto.</p>';

  const wa = $('#waFloat');
  if (waDigits()) { wa.href = waLink(); wa.hidden = false; } else wa.hidden = true;
}

/* ---------- Disponibilidad ---------- */
const carSlots = carId => slots.filter(s => s.carId === carId);
const isBooked = (carId, iso) => carSlots(carId).some(s => iso >= s.start && iso < s.end);
function rangeFree(carId, start, end) {
  return !carSlots(carId).some(s => s.start < end && s.end > start);
}
function nextAvailable(carId) {
  let d = new Date();
  for (let i = 0; i < 365; i++) { if (!isBooked(carId, toISO(d))) return toISO(d); d = addDays(d, 1); }
  return null;
}

/* ---------- Precio (vista previa; el total real lo calcula Supabase) ---------- */
function calcPrice(car, start, end, extras = {}, place = '') {
  const days = Math.max(daysBetween(start, end), 0);
  const base = days * car.price;
  const lines = [];
  let extrasTotal = 0;
  Object.entries(EXTRAS).forEach(([k, v]) => { if (extras[k]) { extrasTotal += v * days; lines.push([k, v * days]); } });
  const delivery = place.includes('domicilio') ? DELIVERY_FEE : 0;
  const discount = days >= 7 ? base * 0.10 : 0;
  const subtotal = base + extrasTotal + delivery - discount;
  const tax = subtotal * TAX;
  return { days, base, extrasTotal, lines, delivery, discount, subtotal, tax, total: subtotal + tax };
}

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg, error = false) {
  const t = $('#toast');
  t.textContent = msg; t.className = 'toast show' + (error ? ' error' : '');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3600);
}

/* ---------- Modales ---------- */
function openModal(id) { $('#' + id).classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeModal(el) {
  el.classList.remove('open');
  if (el.id === 'carModal') stopGalleryTimer();
  if (!$$('.modal.open').length && !$('#lightbox').classList.contains('open')) document.body.style.overflow = '';
}
$$('.modal').forEach(m => m.addEventListener('click', e => {
  if (e.target === m || e.target.closest('[data-close]')) closeModal(m);
}));

document.addEventListener('keydown', e => {
  if ($('#lightbox').classList.contains('open')) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lbGo(lbIndex - 1);
    if (e.key === 'ArrowRight') lbGo(lbIndex + 1);
    return;
  }
  if (e.key === 'Escape') { const open = [...$$('.modal.open')].pop(); if (open) closeModal(open); }
  if ($('#carModal').classList.contains('open') && !e.target.matches('input,textarea,select')) {
    if (e.key === 'ArrowLeft') showPhoto(galIndex - 1);
    if (e.key === 'ArrowRight') showPhoto(galIndex + 1);
  }
});

/* ---------- Navegación ---------- */
function showView(name) {
  $$('.view').forEach(v => v.classList.remove('active'));
  $('#view-' + name).classList.add('active');
  $$('.nav-btn[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === name));
  $('#adminBtn').classList.toggle('active', name === 'admin');
  $('#hero').style.display = name === 'catalog' ? '' : 'none';
  if (name === 'admin') renderAdmin();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
$$('[data-view]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); showView(b.dataset.view); }));
$('#adminBtn').addEventListener('click', () => isAdmin ? showView('admin') : (openModal('loginModal'), $('#adminEmail').focus()));

/* ---------- Sesión del administrador (Supabase Auth) ---------- */
// El admin escribe un usuario (ej: "admin"); Supabase recibe "admin@rentcar-admin.com"
function usernameToEmail(u) {
  u = u.trim().toLowerCase();
  return u.includes('@') ? u : `${u}@${CFG.ADMIN_DOMAIN || 'rentcar-admin.com'}`;
}
async function checkAdmin() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) { isAdmin = false; return false; }
  const { data } = await sb.rpc('is_admin');
  isAdmin = data === true;
  return isAdmin;
}

$('#loginForm').addEventListener('submit', async e => {
  e.preventDefault();
  if (!sb) return;
  const btn = $('#loginBtn');
  busy(btn, true, 'Entrando...'); $('#loginError').textContent = '';
  const { error } = await sb.auth.signInWithPassword({ email: usernameToEmail($('#adminEmail').value), password: $('#adminPass').value });
  if (error) { busy(btn, false); $('#loginError').textContent = 'Usuario o contraseña incorrectos'; return; }
  if (!(await checkAdmin())) {
    await sb.auth.signOut(); busy(btn, false);
    $('#loginError').textContent = 'Esta cuenta no tiene permisos de administrador';
    return;
  }
  busy(btn, false); $('#adminPass').value = '';
  await Promise.all([loadCars(), loadBookings()]);
  closeModal($('#loginModal')); fillCategories(); renderCatalog(); showView('admin');
  toast('Bienvenido, administrador');
});

$('#logoutBtn').addEventListener('click', async () => {
  await sb.auth.signOut();
  isAdmin = false; bookings = [];
  await loadCars(); fillCategories(); renderCatalog();
  showView('catalog'); toast('Sesión cerrada');
});

/* ---------- Catálogo ---------- */
const visibleCars = () => cars.filter(c => c.active);

function fillCategories() {
  const cats = [...new Set(visibleCars().map(c => c.category))];
  const sel = $('#categoryFilter');
  const current = sel.value;
  sel.innerHTML = '<option value="">Todas</option>' + cats.map(c => `<option>${esc(c)}</option>`).join('');
  sel.value = cats.includes(current) ? current : '';
  $('#categoryChips').innerHTML =
    `<button class="chip ${!sel.value ? 'active' : ''}" data-cat="">Todos <small>${visibleCars().length}</small></button>` +
    cats.map(c => `<button class="chip ${sel.value === c ? 'active' : ''}" data-cat="${esc(c)}">${esc(c)} <small>${visibleCars().filter(x => x.category === c).length}</small></button>`).join('');
}
$('#categoryChips').addEventListener('click', e => {
  const chip = e.target.closest('.chip'); if (!chip) return;
  $('#categoryFilter').value = chip.dataset.cat;
  fillCategories(); renderCatalog();
});

function renderCatalog() {
  const q = $('#searchInput').value.toLowerCase().trim();
  const cat = $('#categoryFilter').value;
  const tr = $('#transFilter').value;
  const sort = $('#sortBy').value;
  let list = visibleCars().filter(c =>
    (!q || `${c.brand} ${c.model} ${c.category} ${c.year} ${c.fuel}`.toLowerCase().includes(q)) &&
    (!cat || c.category === cat) && (!tr || c.trans === tr));

  if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (sort === 'year-desc') list.sort((a, b) => b.year - a.year);

  $('#resultNum').textContent = list.length;
  $('#resultCount').textContent = list.length === visibleCars().length
    ? `vehículo${list.length !== 1 ? 's' : ''} disponibles` : `de ${visibleCars().length} vehículos`;

  if (!list.length) {
    $('#carGrid').innerHTML = `<div class="empty">${visibleCars().length ? 'No hay vehículos que coincidan con tu búsqueda.' : 'Pronto agregaremos vehículos a nuestra flota.'}</div>`;
    return;
  }

  $('#carGrid').innerHTML = list.map(c => {
    const freeToday = !isBooked(c.id, todayISO());
    const next = freeToday ? null : nextAvailable(c.id);
    const photos = c.photos.length ? c.photos : [''];
    return `
    <article class="car-card" data-id="${c.id}">
      <div class="car-img" data-slides="${photos.length}">
        ${photos.map((p, i) => `<img src="${esc(p)}" alt="${esc(carName(c))}" class="${i === 0 ? 'show' : ''}" loading="lazy">`).join('')}
        <span class="badge">${esc(c.category)}</span>
        ${photos.length > 1 ? `<span class="photo-count">${ic('camera')} ${photos.length}</span>
          <div class="dots">${photos.map((_, i) => `<span class="${i === 0 ? 'on' : ''}"></span>`).join('')}</div>` : ''}
      </div>
      <div class="car-body">
        <h3>${esc(carName(c))} <span>${c.year}</span></h3>
        <div class="car-meta">
          <span>${ic('users')} ${c.seats} pasajeros</span>
          <span>${ic('gear')} ${esc(c.trans)}</span>
          <span>${ic('fuel')} ${esc(c.fuel)}</span>
          <span>${ic('bag')} ${c.bags} maleta${c.bags !== 1 ? 's' : ''}</span>
        </div>
        <div class="car-foot">
          <div class="price">${money(c.price)} <small>/ día</small></div>
          <span class="avail ${freeToday ? 'ok' : 'no'}">${freeToday ? 'Disponible hoy' : next ? 'Libre desde ' + shortDate(next) : 'No disponible'}</span>
        </div>
      </div>
    </article>`;
  }).join('');
}
['#searchInput', '#transFilter', '#sortBy'].forEach(s => $(s).addEventListener('input', renderCatalog));
$('#categoryFilter').addEventListener('input', () => { fillCategories(); renderCatalog(); });
$('#carGrid').addEventListener('click', e => { const card = e.target.closest('.car-card'); if (card) openCar(card.dataset.id); });

// Rotación automática de fotos en las tarjetas (cada 7 s)
setInterval(() => {
  if (document.hidden) return;
  $$('.car-img').forEach(box => {
    const imgs = box.querySelectorAll('img');
    if (imgs.length < 2) return;
    let i = [...imgs].findIndex(x => x.classList.contains('show'));
    imgs[i].classList.remove('show');
    i = (i + 1) % imgs.length;
    imgs[i].classList.add('show');
    box.querySelectorAll('.dots span').forEach((d, k) => d.classList.toggle('on', k === i));
  });
}, SLIDE_MS);

// Imagen del hero: rota entre las portadas de la flota
let heroIdx = 0;
function updateHero() {
  const covers = visibleCars().map(c => c.photos[0]).filter(Boolean);
  if (!covers.length) return;
  heroIdx %= covers.length;
  const im = $('#heroImg');
  im.style.opacity = 0;
  setTimeout(() => { im.src = covers[heroIdx]; im.style.opacity = 1; }, 300);
}
setInterval(() => { if (!document.hidden) { heroIdx++; updateHero(); } }, SLIDE_MS);

/* ---------- Detalle del vehículo + galería ---------- */
let currentCar = null, galIndex = 0, galTimer = null;
let calMonth = new Date(), selStart = null, selEnd = null;

function openCar(id) {
  currentCar = cars.find(c => c.id === id);
  if (!currentCar) return;
  const c = currentCar;
  galIndex = 0; selStart = selEnd = null;
  calMonth = new Date(); calMonth.setDate(1);

  $('#dCategory').textContent = c.category;
  $('#dName').textContent = `${carName(c)} ${c.year}`;
  $('#dDesc').textContent = c.desc || 'Sin descripción.';
  $('#dPrice').textContent = money(c.price);
  $('#mPrice').textContent = money(c.price);
  $('#dSpecs').innerHTML = [
    ['users', c.seats, 'Pasajeros'], ['gear', c.trans, 'Transmisión'],
    ['fuel', c.fuel, 'Combustible'], ['bag', c.bags, 'Maletas']
  ].map(([i, v, l]) => `<div class="spec">${ic(i)}<b>${esc(v)}</b><span>${l}</span></div>`).join('');
  $('#featuresBlock').style.display = c.features?.length ? '' : 'none';
  $('#dFeatures').innerHTML = (c.features || []).map(f => `<span>${ic('check')} ${esc(f)}</span>`).join('');

  const q = `Hola, me interesa el ${carName(c)} ${c.year}. ¿Me pueden dar más información?`;
  const actions = [];
  if (waDigits()) actions.push(`<a class="btn btn-wa btn-sm" href="${waLink(q)}" target="_blank" rel="noopener">${ic('whatsapp')} WhatsApp</a>`);
  if (settings.email) actions.push(`<a class="btn btn-primary btn-sm" href="${mailLink('Consulta: ' + carName(c), q)}">${ic('mail')} Correo</a>`);
  if (settings.phone) actions.push(`<a class="btn btn-ghost btn-sm" href="${telLink()}">${ic('phone')} Llamar</a>`);
  $('#detailContact').innerHTML = actions.length
    ? `<div><strong>¿Tienes preguntas sobre este vehículo?</strong><p>Nuestro equipo te responde a la brevedad.</p></div><div class="dc-actions">${actions.join('')}</div>`
    : '';

  const multi = c.photos.length > 1;
  $('#galleryThumbs').innerHTML = multi ? c.photos.map((p, i) => `<img src="${esc(p)}" data-i="${i}" alt="">`).join('') : '';
  $('#galPrev').style.display = $('#galNext').style.display = multi ? '' : 'none';
  $('.gal-progress').style.display = multi ? '' : 'none';
  $('#galleryImg').src = c.photos[0] || '';
  showPhoto(0, true);

  $('#bookingForm').reset();
  $('#pickupTime').value = '10:00';
  $('#startDate').min = $('#endDate').min = todayISO();
  renderCalendar(); updateSummary();
  openModal('carModal');
  $('#carModal').scrollTop = 0;
}

function showPhoto(i, instant = false) {
  const photos = currentCar.photos;
  if (!photos.length) { $('#galCount').textContent = ''; return; }
  galIndex = (i + photos.length) % photos.length;
  const main = $('#galleryImg');
  if (instant) main.src = photos[galIndex];
  else {
    main.style.opacity = 0;
    setTimeout(() => { main.src = photos[galIndex]; main.style.opacity = 1; }, 220);
  }
  $('#galCount').textContent = `${galIndex + 1} / ${photos.length}`;
  $$('#galleryThumbs img').forEach((t, k) => t.classList.toggle('active', k === galIndex));
  startGalleryTimer();
}
function startGalleryTimer() {
  stopGalleryTimer();
  if (!currentCar || currentCar.photos.length < 2) return;
  const bar = $('#galProgress');
  bar.classList.remove('run'); void bar.offsetWidth; bar.classList.add('run');
  galTimer = setTimeout(() => showPhoto(galIndex + 1), SLIDE_MS);
}
function stopGalleryTimer() { clearTimeout(galTimer); $('#galProgress').classList.remove('run'); }

$('#galPrev').addEventListener('click', e => { e.stopPropagation(); showPhoto(galIndex - 1); });
$('#galNext').addEventListener('click', e => { e.stopPropagation(); showPhoto(galIndex + 1); });
$('#galleryThumbs').addEventListener('click', e => { if (e.target.dataset.i) showPhoto(+e.target.dataset.i); });
$('#galleryMain').addEventListener('click', () => openLightbox(currentCar.photos, galIndex, `${carName(currentCar)} ${currentCar.year}`));

let touchX = 0;
$('#galleryMain').addEventListener('touchstart', e => touchX = e.touches[0].clientX, { passive: true });
$('#galleryMain').addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) { e.preventDefault(); showPhoto(galIndex + (dx < 0 ? 1 : -1)); }
});

// Botón "Reservar ahora" del teléfono: baja hasta el calendario
$('#mBookBtn').addEventListener('click', () => {
  const modal = $('#carModal');
  const top = $('#bookingSection').getBoundingClientRect().top - modal.getBoundingClientRect().top + modal.scrollTop - 70;
  modal.scrollTo({ top, behavior: 'smooth' });
});

/* ---------- Visor de fotos en grande ---------- */
let lbPhotos = [], lbIndex = 0, lbTimer = null;
function openLightbox(photos, index, caption) {
  if (!photos.length) return;
  stopGalleryTimer();
  lbPhotos = photos; $('#lbCaption').textContent = caption || '';
  const multi = photos.length > 1;
  $('#lbPrev').style.display = $('#lbNext').style.display = multi ? '' : 'none';
  $('#lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
  lbGo(index, true);
}
function lbGo(i, instant = false) {
  lbIndex = (i + lbPhotos.length) % lbPhotos.length;
  const im = $('#lbImg');
  if (instant) im.src = lbPhotos[lbIndex];
  else { im.style.opacity = 0; setTimeout(() => { im.src = lbPhotos[lbIndex]; im.style.opacity = 1; }, 200); }
  $('#lbCount').textContent = lbPhotos.length > 1 ? `${lbIndex + 1} / ${lbPhotos.length}` : '';
  clearTimeout(lbTimer);
  if (lbPhotos.length > 1) lbTimer = setTimeout(() => lbGo(lbIndex + 1), SLIDE_MS);
}
function closeLightbox() {
  clearTimeout(lbTimer);
  $('#lightbox').classList.remove('open');
  if ($('#carModal').classList.contains('open')) showPhoto(lbIndex, true);
  else document.body.style.overflow = '';
}
$('#lbPrev').addEventListener('click', e => { e.stopPropagation(); lbGo(lbIndex - 1); });
$('#lbNext').addEventListener('click', e => { e.stopPropagation(); lbGo(lbIndex + 1); });
$('#lbClose').addEventListener('click', closeLightbox);
$('#lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLightbox(); });
$('#lightbox').addEventListener('touchstart', e => touchX = e.touches[0].clientX, { passive: true });
$('#lightbox').addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) lbGo(lbIndex + (dx < 0 ? 1 : -1));
});

/* ---------- Calendario ---------- */
function renderCalendar() {
  const y = calMonth.getFullYear(), m = calMonth.getMonth();
  const mName = calMonth.toLocaleDateString('es-DO', { month: 'long' });
  $('#calTitle').textContent = `${mName[0].toUpperCase()}${mName.slice(1)} ${y}`;
  const offset = (new Date(y, m, 1).getDay() + 6) % 7;
  const total = new Date(y, m + 1, 0).getDate();
  const today = todayISO();
  let html = '<span class="cal-day empty-cell"></span>'.repeat(offset);

  for (let d = 1; d <= total; d++) {
    const iso = toISO(new Date(y, m, d));
    const cls = ['cal-day'];
    let disabled = false;
    if (iso < today) { cls.push('past'); disabled = true; }
    else if (isBooked(currentCar.id, iso)) { cls.push('booked'); disabled = true; }
    if (iso === today) cls.push('today');
    if (iso === selStart || iso === selEnd) cls.push('selected');
    else if (selStart && selEnd && iso > selStart && iso < selEnd) cls.push('in-range');
    html += `<button type="button" class="${cls.join(' ')}" data-date="${iso}" ${disabled ? 'disabled' : ''}>${d}</button>`;
  }
  $('#calDays').innerHTML = html;
  const now = new Date(); now.setDate(1); now.setHours(0, 0, 0, 0);
  $('#calPrev').disabled = calMonth <= now;
  $('#calHint').textContent = !selStart ? 'Selecciona la fecha de recogida'
    : !selEnd ? 'Ahora selecciona la fecha de devolución'
    : `Alquiler de ${daysBetween(selStart, selEnd)} día(s)`;
}
$('#calPrev').addEventListener('click', () => { calMonth.setMonth(calMonth.getMonth() - 1); renderCalendar(); });
$('#calNext').addEventListener('click', () => { calMonth.setMonth(calMonth.getMonth() + 1); renderCalendar(); });

$('#calDays').addEventListener('click', e => {
  const iso = e.target.dataset.date;
  if (!iso || e.target.disabled) return;
  if (!selStart || selEnd || iso <= selStart) { selStart = iso; selEnd = null; }
  else {
    if (!rangeFree(currentCar.id, selStart, iso)) { toast('Hay días reservados dentro de ese rango', true); return; }
    selEnd = iso;
  }
  $('#startDate').value = selStart || '';
  $('#endDate').value = selEnd || '';
  renderCalendar(); updateSummary();
});

['#startDate', '#endDate'].forEach(s => $(s).addEventListener('change', () => {
  selStart = $('#startDate').value || null;
  selEnd = $('#endDate').value || null;
  if (selStart) { calMonth = parseISO(selStart); calMonth.setDate(1); }
  renderCalendar(); updateSummary();
}));
['#exInsurance', '#exGps', '#exChild', '#pickupPlace'].forEach(s => $(s).addEventListener('change', updateSummary));

const getExtras = () => ({ insurance: $('#exInsurance').checked, gps: $('#exGps').checked, child: $('#exChild').checked });

function updateSummary() {
  const box = $('#summary');
  if (!selStart || !selEnd || selEnd <= selStart) {
    box.innerHTML = '<span class="muted">Selecciona las fechas para ver el precio total.</span>';
    return;
  }
  const p = calcPrice(currentCar, selStart, selEnd, getExtras(), $('#pickupPlace').value);
  box.innerHTML = `
    <div class="line"><span>${money(currentCar.price)} × ${p.days} día(s)</span><span>${money(p.base)}</span></div>
    ${p.lines.map(([k, v]) => `<div class="line"><span>${EXTRA_NAMES[k]}</span><span>${money(v)}</span></div>`).join('')}
    ${p.delivery ? `<div class="line"><span>Entrega a domicilio</span><span>${money(p.delivery)}</span></div>` : ''}
    ${p.discount ? `<div class="line" style="color:var(--success)"><span>Descuento 7+ días (10%)</span><span>-${money(p.discount)}</span></div>` : ''}
    <div class="line"><span>ITBIS (18%)</span><span>${money(p.tax)}</span></div>
    <div class="line total"><span>Total</span><span>${money(p.total)}</span></div>`;
}

/* ---------- Crear reserva ---------- */
$('#bookingForm').addEventListener('submit', async e => {
  e.preventDefault();
  const start = $('#startDate').value, end = $('#endDate').value;
  if (!start || !end || end <= start) return toast('La devolución debe ser después de la recogida', true);
  if (start < todayISO()) return toast('La fecha de recogida ya pasó', true);
  if (!rangeFree(currentCar.id, start, end)) return toast('El vehículo no está disponible en esas fechas', true);

  const btn = $('#bookBtn');
  busy(btn, true, 'Confirmando...');
  const { data, error } = await sb.rpc('create_booking', {
    p_car_id: currentCar.id, p_start: start, p_end: end,
    p_time: $('#pickupTime').value, p_place: $('#pickupPlace').value,
    p_name: $('#cName').value, p_email: $('#cEmail').value, p_phone: $('#cPhone').value,
    p_extras: getExtras()
  });
  busy(btn, false);
  if (error) { toast(errMsg(error), true); await loadSlots(); renderCalendar(); return; }

  const booking = bookingFromDb(data);
  bookingCache[booking.code] = booking;
  await loadSlots();
  closeModal($('#carModal'));
  renderCatalog();
  showBooking(booking.code, true);
});

/* ---------- Detalle de reserva ---------- */
const STATUS = { confirmed: 'Confirmada', active: 'En curso', completed: 'Completada', cancelled: 'Cancelada' };

function showBooking(code, isNew = false) {
  const b = bookingCache[code];
  if (!b) return;
  const c = cars.find(x => x.id === b.carId) || { brand: 'Vehículo', model: 'no disponible', photos: [], price: 0 };
  const p = calcPrice(c, b.start, b.end, b.extras, b.place);
  const canCancel = b.status === 'confirmed' && b.start > todayISO();
  const msg = `Hola, tengo la reserva ${b.code} (${carName(c)}, ${b.start} a ${b.end}).`;

  $('#bookingDetail').innerHTML = `
    <div class="confirm-head">
      ${isNew ? `<div class="confirm-icon">${ic('check')}</div><h3>Reserva confirmada</h3><p class="muted">Guarda tu código para consultar o cancelar tu reserva.</p>` : '<h3>Detalle de la reserva</h3>'}
      <div class="code-box">${esc(b.code)}</div>
      <span class="status st-${b.status}">${STATUS[b.status]}</span>
    </div>
    <div class="detail-car">
      ${c.photos[0] ? `<img src="${esc(c.photos[0])}" alt="">` : ''}
      <div><strong>${esc(carName(c))} ${c.year || ''}</strong><br><span class="muted">${esc(c.category || '')} · ${esc(c.trans || '')}</span></div>
    </div>
    <div class="timeline">
      <div class="pt"><small>RECOGIDA</small><strong>${fmtDate(b.start)}</strong><br><span class="muted">${esc(b.time)} · ${esc(b.place)}</span></div>
      <div class="arrow">${ic('chevR')}<small>${p.days} día${p.days !== 1 ? 's' : ''}</small></div>
      <div class="pt"><small>DEVOLUCIÓN</small><strong>${fmtDate(b.end)}</strong><br><span class="muted">${esc(b.time)} · ${esc(b.place.replace(' (+$25)', ''))}</span></div>
    </div>
    <table class="detail-table">
      <tr><td>Cliente</td><td>${esc(b.name)}</td></tr>
      <tr><td>Correo</td><td>${esc(b.email)}</td></tr>
      <tr><td>Teléfono</td><td>${esc(b.phone)}</td></tr>
      <tr><td>Duración del alquiler</td><td>${p.days} día(s)</td></tr>
      <tr><td>Tarifa diaria</td><td>${money(c.price)}</td></tr>
      <tr><td>Extras</td><td>${p.lines.length ? p.lines.map(([k]) => EXTRA_NAMES[k]).join(', ') : 'Ninguno'}</td></tr>
      ${p.discount ? `<tr><td>Descuento</td><td style="color:var(--success)">-${money(p.discount)}</td></tr>` : ''}
      <tr><td><strong>Total a pagar (ITBIS incluido)</strong></td><td style="color:var(--primary);font-size:1.15rem">${money(b.total)}</td></tr>
      <tr><td>Depósito reembolsable</td><td>${money(DEPOSIT)}</td></tr>
    </table>
    <div class="notice">${ic('info')}<div><strong>Para recoger el vehículo trae:</strong> licencia de conducir vigente, cédula o pasaporte y tarjeta de crédito para el depósito. El vehículo se entrega con el tanque lleno y debe devolverse igual. Cancelación gratuita hasta 24 horas antes.</div></div>
    <div class="detail-actions">
      <button class="btn btn-ghost" onclick="window.print()">${ic('printer')} Imprimir</button>
      ${waDigits() ? `<a class="btn btn-wa" href="${waLink(msg)}" target="_blank" rel="noopener">${ic('whatsapp')} Escribir</a>` : ''}
      ${canCancel ? `<button class="btn btn-danger" onclick="cancelBooking('${b.code}')">Cancelar reserva</button>` : ''}
    </div>`;
  openModal('bookingModal');
}

async function cancelBooking(code) {
  if (!confirm('¿Seguro que deseas cancelar esta reserva?')) return;
  const b = bookingCache[code];
  const { data, error } = isAdmin
    ? await sb.from('bookings').update({ status: 'cancelled' }).eq('code', code).select().then(r => ({ data: !r.error, error: r.error }))
    : await sb.rpc('cancel_booking', { p_code: code, p_email: b.email });
  if (error || !data) return toast(error ? errMsg(error) : 'Esta reserva ya no se puede cancelar', true);
  b.status = 'cancelled';
  closeModal($('#bookingModal'));
  toast('Reserva cancelada');
  await loadSlots(); renderCatalog(); runLookup();
  if (isAdmin) { await loadBookings(); renderAdmin(); }
}

/* ---------- Mis reservas ---------- */
async function runLookup() {
  const q = $('#lookupInput').value.trim();
  const box = $('#lookupResults');
  if (!q) { box.innerHTML = ''; return; }
  box.innerHTML = '<div class="card empty">Buscando...</div>';
  const { data, error } = await sb.rpc('find_bookings', { q });
  if (error) { box.innerHTML = `<div class="card empty">${esc(errMsg(error))}</div>`; return; }
  const found = (data || []).map(bookingFromDb);
  found.forEach(b => bookingCache[b.code] = b);
  if (!found.length) { box.innerHTML = '<div class="card empty">No se encontraron reservas con ese dato.</div>'; return; }
  box.innerHTML = found.map(b => {
    const c = cars.find(x => x.id === b.carId) || { brand: 'Vehículo', model: '', photos: [] };
    return `<div class="card booking-item" data-code="${b.code}">
      ${c.photos[0] ? `<img src="${esc(c.photos[0])}" alt="">` : ''}
      <div class="bi-info">
        <strong>${esc(carName(c))}</strong> <span class="muted">· ${b.code}</span><br>
        <span class="muted">${fmtDate(b.start)} — ${fmtDate(b.end)} · ${daysBetween(b.start, b.end)} día(s)</span>
      </div>
      <div style="text-align:right"><span class="status st-${b.status}">${STATUS[b.status]}</span><br><strong>${money(b.total)}</strong></div>
    </div>`;
  }).join('');
}
$('#lookupBtn').addEventListener('click', runLookup);
$('#lookupInput').addEventListener('keydown', e => { if (e.key === 'Enter') runLookup(); });
$('#lookupResults').addEventListener('click', e => { const it = e.target.closest('.booking-item'); if (it) showBooking(it.dataset.code); });

/* ---------- Admin ---------- */
function renderAdmin() {
  if (!isAdmin) return;
  const valid = bookings.filter(b => b.status !== 'cancelled');
  const revenue = valid.reduce((s, b) => s + b.total, 0);
  $('#adminStats').innerHTML = `
    <div class="stat"><span>Vehículos en flota</span><b>${cars.length}</b></div>
    <div class="stat"><span>Alquilados hoy</span><b>${cars.filter(c => isBooked(c.id, todayISO())).length}</b></div>
    <div class="stat"><span>Reservas activas</span><b>${valid.filter(b => b.status === 'confirmed' || b.status === 'active').length}</b></div>
    <div class="stat"><span>Ingresos totales</span><b>${money(revenue)}</b></div>`;

  $('#fleetTable').innerHTML = cars.map(c => `
    <tr>
      <td><div class="car-cell">${c.photos[0] ? `<img src="${esc(c.photos[0])}" alt="">` : ''}<div><strong>${esc(carName(c))}</strong><br><span class="muted">${c.year} · ${c.photos.length} foto(s)</span></div></div></td>
      <td>${esc(c.category)}</td>
      <td>${money(c.price)}</td>
      <td>${c.active ? '<span class="status st-confirmed">Activo</span>' : '<span class="status st-completed">Mantenimiento</span>'}</td>
      <td>${carSlots(c.id).length}</td>
      <td><div class="row-actions">
        <button class="btn btn-ghost btn-sm" data-edit="${c.id}">${ic('edit')} Editar</button>
        <button class="btn btn-danger btn-sm" data-del="${c.id}" aria-label="Eliminar">${ic('trash')}</button>
      </div></td>
    </tr>`).join('') || '<tr><td colspan="6" class="empty">No hay vehículos.</td></tr>';

  $('#bookingsTable').innerHTML = bookings.map(b => {
    const c = cars.find(x => x.id === b.carId);
    return `<tr>
      <td><strong>${b.code}</strong></td>
      <td>${esc(b.name)}<br><span class="muted">${esc(b.phone)}</span></td>
      <td>${c ? esc(carName(c)) : '<span class="muted">Eliminado</span>'}</td>
      <td>${shortDate(b.start)} — ${shortDate(b.end)}<br><span class="muted">${daysBetween(b.start, b.end)} día(s)</span></td>
      <td>${money(b.total)}</td>
      <td><select data-status="${b.code}">${Object.entries(STATUS).map(([k, v]) => `<option value="${k}" ${k === b.status ? 'selected' : ''}>${v}</option>`).join('')}</select></td>
      <td><button class="btn btn-ghost btn-sm" data-view-booking="${b.code}">Ver</button></td>
    </tr>`;
  }).join('') || '<tr><td colspan="7" class="empty">No hay reservas.</td></tr>';

  if (!$('#settingsForm').contains(document.activeElement)) {
    $('#sCompany').value = settings.company || '';
    $('#sWhatsapp').value = settings.whatsapp || '';
    $('#sPhone').value = settings.phone || '';
    $('#sEmail').value = settings.email || '';
    $('#sAddress').value = settings.address || '';
    $('#sHours').value = settings.hours || '';
    $('#sMessage').value = settings.message || '';
  }
}

$$('.tab').forEach(t => t.addEventListener('click', () => {
  $$('.tab').forEach(x => x.classList.remove('active'));
  $$('.tab-panel').forEach(x => x.classList.remove('active'));
  t.classList.add('active'); $('#tab-' + t.dataset.tab).classList.add('active');
}));

$('#settingsForm').addEventListener('submit', async e => {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  const data = {
    company: $('#sCompany').value.trim() || 'Rent Car',
    whatsapp: $('#sWhatsapp').value.trim(), phone: $('#sPhone').value.trim(),
    email: $('#sEmail').value.trim(), address: $('#sAddress').value.trim(),
    hours: $('#sHours').value.trim(), message: $('#sMessage').value.trim()
  };
  busy(btn, true);
  const { error } = await sb.from('settings').update(data).eq('id', 1);
  busy(btn, false);
  if (error) return toast(errMsg(error), true);
  settings = { ...settings, ...data }; renderContact(); toast('Información de contacto guardada');
});

$('#fleetTable').addEventListener('click', async e => {
  const edit = e.target.closest('[data-edit]'), del = e.target.closest('[data-del]');
  if (edit) openEditor(edit.dataset.edit);
  if (del) {
    const c = cars.find(x => x.id === del.dataset.del);
    if (carSlots(c.id).length && !confirm('Este vehículo tiene reservas activas. ¿Eliminarlo de todos modos?')) return;
    if (!confirm(`¿Eliminar ${carName(c)}?`)) return;
    const { error } = await sb.from('cars').delete().eq('id', c.id);
    if (error) return toast(errMsg(error), true);
    await removeStoragePhotos(c.photos);
    cars = cars.filter(x => x.id !== c.id);
    refreshAll(); toast('Vehículo eliminado');
  }
});
$('#bookingsTable').addEventListener('change', async e => {
  const code = e.target.dataset.status; if (!code) return;
  const { error } = await sb.from('bookings').update({ status: e.target.value }).eq('code', code);
  if (error) { toast(errMsg(error), true); renderAdmin(); return; }
  const b = bookings.find(x => x.code === code); if (b) b.status = e.target.value;
  await loadSlots(); renderAdmin(); renderCatalog(); toast('Estado actualizado');
});
$('#bookingsTable').addEventListener('click', e => { const b = e.target.closest('[data-view-booking]'); if (b) showBooking(b.dataset.viewBooking); });

function refreshAll() { renderAdmin(); fillCategories(); renderCatalog(); updateHero(); }

/* ---------- Fotos en Supabase Storage ---------- */
const isDataUrl = s => s.startsWith('data:');
function storagePath(url) {
  const marker = `/storage/v1/object/public/${BUCKET}/`;
  const i = url.indexOf(marker);
  return i >= 0 ? decodeURIComponent(url.slice(i + marker.length)) : null;
}
async function removeStoragePhotos(urls) {
  const paths = urls.map(storagePath).filter(Boolean);
  if (paths.length) await sb.storage.from(BUCKET).remove(paths);
}
async function uploadPhoto(dataUrl, folder) {
  const blob = await (await fetch(dataUrl)).blob();
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const { error } = await sb.storage.from(BUCKET).upload(path, blob, { contentType: 'image/jpeg', cacheControl: '31536000' });
  if (error) throw error;
  return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

/* ---------- Editor de vehículos ---------- */
let editingId = null, editPhotos = [], originalPhotos = [];

function openEditor(id = null) {
  editingId = id;
  const c = id ? cars.find(x => x.id === id) : null;
  $('#editTitle').textContent = c ? `Editar ${carName(c)}` : 'Agregar vehículo';
  $('#fBrand').value = c?.brand || '';
  $('#fModel').value = c?.model || '';
  $('#fYear').value = c?.year || new Date().getFullYear();
  $('#fCategory').value = c?.category || 'Sedán';
  $('#fPrice').value = c?.price || '';
  $('#fSeats').value = c?.seats || 5;
  $('#fTrans').value = c?.trans || 'Automática';
  $('#fFuel').value = c?.fuel || 'Gasolina';
  $('#fBags').value = c?.bags ?? 2;
  $('#fActive').value = c && !c.active ? '0' : '1';
  $('#fDesc').value = c?.desc || '';
  $('#fFeatures').value = (c?.features || []).join(', ');
  $('#fPhotoUrl').value = '';
  editPhotos = [...(c?.photos || [])];
  originalPhotos = [...editPhotos];
  renderPhotoPreview();
  openModal('editModal');
}
$('#addCarBtn').addEventListener('click', () => openEditor());

function renderPhotoPreview() {
  $('#photoPreview').innerHTML = editPhotos.map((p, i) => `
    <div class="ph ${i === 0 ? 'cover' : ''}">
      <img src="${esc(p)}" alt="">
      ${i === 0 ? '<span class="ph-tag">PORTADA</span>' : ''}
      <div class="ph-actions">
        ${i > 0 ? `<button type="button" data-cover="${i}" title="Usar como portada">${ic('star')}</button>` : ''}
        <button type="button" data-remove="${i}" title="Quitar">${ic('x')}</button>
      </div>
    </div>`).join('');
}
$('#photoPreview').addEventListener('click', e => {
  const btn = e.target.closest('button'); if (!btn) return;
  if (btn.dataset.cover) { const [p] = editPhotos.splice(+btn.dataset.cover, 1); editPhotos.unshift(p); }
  if (btn.dataset.remove) editPhotos.splice(+btn.dataset.remove, 1);
  renderPhotoPreview();
});

// Redimensiona y comprime la imagen antes de subirla
function compressImage(file, maxW = 1600, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const im = new Image();
      im.onload = () => {
        const scale = Math.min(1, maxW / im.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(im.width * scale);
        canvas.height = Math.round(im.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(im, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      im.onerror = reject;
      im.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
async function addFiles(files) {
  const imgs = [...files].filter(f => f.type.startsWith('image/'));
  if (!imgs.length) return;
  toast('Procesando fotos...');
  for (const f of imgs) {
    try { editPhotos.push(await compressImage(f)); } catch { toast('No se pudo leer ' + f.name, true); }
  }
  renderPhotoPreview(); toast(`${imgs.length} foto(s) lista(s) para subir`);
}
const zone = $('#uploadZone');
zone.addEventListener('click', () => $('#fPhotos').click());
$('#fPhotos').addEventListener('change', e => { addFiles(e.target.files); e.target.value = ''; });
zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('drag'); });
zone.addEventListener('dragleave', () => zone.classList.remove('drag'));
zone.addEventListener('drop', e => { e.preventDefault(); zone.classList.remove('drag'); addFiles(e.dataTransfer.files); });
$('#addUrlBtn').addEventListener('click', () => {
  const url = $('#fPhotoUrl').value.trim();
  if (!/^https?:\/\//i.test(url)) return toast('Pega una URL válida (https://...)', true);
  editPhotos.push(url); $('#fPhotoUrl').value = ''; renderPhotoPreview();
});

$('#carForm').addEventListener('submit', async e => {
  e.preventDefault();
  if (!editPhotos.length) return toast('Agrega al menos una foto', true);
  const btn = $('#saveCarBtn');
  busy(btn, true, 'Subiendo fotos...');
  try {
    const folder = editingId || crypto.randomUUID();
    const photos = [];
    for (const p of editPhotos) photos.push(isDataUrl(p) ? await uploadPhoto(p, folder) : p);

    const data = {
      brand: $('#fBrand').value.trim(), model: $('#fModel').value.trim(),
      year: +$('#fYear').value, category: $('#fCategory').value, price: +$('#fPrice').value,
      seats: +$('#fSeats').value, trans: $('#fTrans').value, fuel: $('#fFuel').value,
      bags: +$('#fBags').value, active: $('#fActive').value === '1',
      desc: $('#fDesc').value.trim(),
      features: $('#fFeatures').value.split(',').map(s => s.trim()).filter(Boolean),
      photos
    };
    btn.textContent = 'Guardando...';
    const { error } = editingId
      ? await sb.from('cars').update(carToDb(data)).eq('id', editingId)
      : await sb.from('cars').insert(carToDb(data));
    if (error) throw error;

    // Borra del Storage las fotos que el admin quitó
    await removeStoragePhotos(originalPhotos.filter(p => !photos.includes(p)));

    await loadCars();
    closeModal($('#editModal'));
    refreshAll();
    toast(editingId ? 'Vehículo actualizado' : 'Vehículo agregado al catálogo');
  } catch (err) {
    toast('No se pudo guardar: ' + errMsg(err), true);
  } finally {
    busy(btn, false);
  }
});

/* ---------- Inicio ---------- */
async function init() {
  $('#year').textContent = new Date().getFullYear();
  paintIcons();

  if (!sb) {
    const w = $('#configWarning');
    w.hidden = false;
    w.textContent = 'Falta configurar Supabase: abre app.js y pega tu Project URL y tu anon key.';
    $('#carGrid').innerHTML = '<div class="empty">Configura Supabase para cargar los vehículos.</div>';
    return;
  }

  $('#carGrid').innerHTML = '<div class="skeleton"></div>'.repeat(3);
  await checkAdmin();
  await Promise.all([loadCars(), loadSlots(), loadSettings(), loadBookings()]);
  renderContact();
  fillCategories();
  renderCatalog();
  updateHero();
  subscribeRealtime();

  sb.auth.onAuthStateChange(async event => {
    if (event === 'SIGNED_OUT' && isAdmin) { isAdmin = false; bookings = []; showView('catalog'); }
  });
}
init();