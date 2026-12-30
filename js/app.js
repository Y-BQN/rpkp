/* ============ IKON (inline SVG) ============ */
const ICONS = {
  person: '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="text-slate-400" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  group: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  plus: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  file: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
  folder: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
  logout: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  eye: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
  check: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
  trash: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>'
};

const TAB_ICONS = {
  Profile: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  Team: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  Creat: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  SOP: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
  Folder: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>'
};

/* ============ STATE ============ */
const state = {
  user: null,
  config: {},
  menus: [],
  periodes: [],
  periode: '',
  activeTab: '',
  teamRows: [],
  teamDirty: false,
  master: null,
  creatRows: []
};

const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function escapeHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

/* ============ TOAST ============ */
function toast(msg, type = 'info') {
  const el = document.createElement('div');
  el.className = `fixed bottom-28 left-1/2 -translate-x-1/2 z-50
                  px-4 py-2 rounded-xl text-sm font-medium shadow-lg
                  ${type === 'error' ? 'bg-red-600 text-white' : 'bg-slate-900 text-white'}`;
  el.setAttribute('role', 'status');
  el.setAttribute('aria-live', 'polite');
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2500);
}

/* ============ BOOT ============ */
document.addEventListener('DOMContentLoaded', init);

async function init() {
  setYear();
  $('#togglePassword').innerHTML = ICONS.eye;
  setupPasswordToggle();
  setupLoginForm();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }

  try {
    await loadConfig();
  } catch (_) { /* tetap jalan dengan default */ }

  const saved = localStorage.getItem('pkp_user');
  if (saved) {
    try {
      state.user = JSON.parse(saved);
      await afterLogin();
    } catch (_) {
      localStorage.removeItem('pkp_user');
    }
  }
}

function setYear() {
  $('#year').textContent = String(new Date().getFullYear());
}

async function loadConfig() {
  const res = await apiCall('config');
  state.config = res.config || {};
  const logo = state.config['Logo App'] || 'icons/icon-192.png';
  const nama = state.config['Nama App'] || 'Rapor PKP';
  const desk = state.config['Deskripsi App'] || 'Laporan Penilaian Kinerja Pegawai';

  $('#loginLogo').src = logo;
  $('#loginLogo').alt = 'Logo ' + nama;
  $('#loginNama').textContent = nama;
  $('#loginDeskripsi').textContent = desk;
  $('#appTitle').textContent = nama;
  document.title = nama;
}

function setupPasswordToggle() {
  const btn = $('#togglePassword');
  const input = $('#password');
  btn.addEventListener('click', () => {
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    btn.setAttribute('aria-label', show ? 'Sembunyikan password' : 'Tampilkan password');
    btn.innerHTML = show ? ICONS.eyeOff : ICONS.eye;
  });
}

function setupLoginForm() {
  $('#loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('#loginBtn');
    const err = $('#loginError');
    err.classList.add('hidden');

    const username = $('#username').value.trim();
    const password = $('#password').value;

    btn.disabled = true;
    btn.textContent = 'Memuat…';

    try {
      const res = await apiCall('login', { username, password });
      state.user = res.user;
      localStorage.setItem('pkp_user', JSON.stringify(state.user));
      await afterLogin();
    } catch (e2) {
      err.textContent = e2.message;
      err.classList.remove('hidden');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Masuk';
    }
  });
}

async function afterLogin() {
  $('#loginView').classList.add('hidden');
  $('#appView').classList.remove('hidden');

  try {
    const [menusRes, periodesRes] = await Promise.all([
      apiCall('getMenus'), apiCall('getPeriodes')
    ]);
    state.menus = menusRes.menus;
    state.periodes = periodesRes.periodes;
    state.periode = state.periodes[0] || '';
  } catch (_) {
    state.menus = ['Profile', 'Team', 'Creat', 'SOP', 'Folder'];
  }

  renderTabBar();
  const first = state.menus.includes('Profile') ? 'Profile' : state.menus[0];
  await switchTab(first);
}

/* ============ TAB BAR ============ */
function renderTabBar() {
  const bar = $('#tabBar');
  bar.innerHTML = `
    <div class="max-w-2xl mx-auto relative flex">
      <div id="tabIndicator"
           class="absolute top-0 h-0.5 bg-slate-900 rounded-full
                  transition-transform duration-200 ease-out"
           style="width:0;left:0;transform:translateX(0)"></div>
      ${state.menus.map(m => `
        <button type="button" data-tab="${escapeHtml(m)}"
                aria-label="${escapeHtml(m)}"
                class="flex-1 flex flex-col items-center justify-center gap-0.5 py-2
                       text-slate-400 hover:text-slate-600
                       focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-slate-900/30
                       transition-colors duration-150">
          ${TAB_ICONS[m] || TAB_ICONS.Creat}
          <span class="tab-label text-[10px] font-medium">${escapeHtml(m)}</span>
        </button>
      `).join('')}
    </div>
  `;
  $$('button[data-tab]', bar).forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
}

function updateTabBar() {
  const bar = $('#tabBar');
  const buttons = $$('button[data-tab]', bar);
  const idx = state.menus.indexOf(state.activeTab);

  buttons.forEach((btn, i) => {
    const active = i === idx;
    btn.classList.toggle('text-slate-900', active);
    btn.classList.toggle('text-slate-400', !active);
    btn.classList.toggle('tab-active', active);
    btn.setAttribute('aria-current', active ? 'page' : 'false');
  });

  if (idx >= 0) {
    const indicator = $('#tabIndicator');
    const pct = 100 / state.menus.length;
    indicator.style.width = pct + '%';
    indicator.style.transform = `translateX(${idx * 100}%)`;
  }
}

/* ============ TAB SWITCH ============ */
async function switchTab(tab) {
  if (state.activeTab === 'Team' && tab !== 'Team') {
    await autoSaveAnggota();
  }
  state.activeTab = tab;
  updateTabBar();

  if (tab === 'Profile')      await renderProfile();
  else if (tab === 'Team')    await renderTeam();
  else if (tab === 'Creat')   await renderCreat();
  else if (tab === 'SOP')     await renderLink('SOP', state.config['SOP']);
  else if (tab === 'Folder')  await renderLink('Folder', state.config['Folder']);
  else {
    $('#mainContent').innerHTML = `
      <section class="bg-white rounded-2xl border border-slate-200 p-6 text-center">
        <p class="text-sm text-slate-500">Menu "${escapeHtml(tab)}" belum dikonfigurasi.</p>
      </section>`;
  }
}

/* ============ PROFILE ============ */
async function renderProfile() {
  const u = state.user;
  const main = $('#mainContent');

  main.innerHTML = `
    <section aria-label="Profil" class="space-y-4">
      <div class="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col items-center text-center">
        <div class="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden">
          ${ICONS.person}
        </div>
        <p class="mt-3 text-base font-semibold">${escapeHtml(u.Nama)}</p>
        <p class="text-sm text-slate-500">${escapeHtml(u.Tugas)}</p>
        <button type="button" id="logoutBtn"
                class="mt-4 inline-flex items-center gap-2 rounded-xl border border-red-200
                       text-red-600 px-4 py-2 text-sm font-medium
                       hover:bg-red-50 focus-visible:ring-2 focus-visible:ring-red-500/30
                       transition-colors duration-150">
          ${ICONS.logout}
          <span>Logout</span>
        </button>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
        ${profileField('Jenjang',  u.Jenjang,  true)}
        ${profileField('Bidang',   u.Bidang,   true)}
        ${profileField('Nama',     u.Nama,     true)}
        ${profileField('Tugas',    u.Tugas,    true)}
        ${profileField('Username', u.Username, false, 'Username')}
        ${profileField('Password', u.Password, false, 'Password')}
      </div>
    </section>
  `;

  $('#logoutBtn').addEventListener('click', logout);

  $$('input[data-key]', main).forEach(inp => {
    inp.addEventListener('change', async () => {
      const key = inp.dataset.key;
      const newVal = inp.value.trim();
      if (!newVal) { inp.value = state.user[key]; return; }

      const newUsername = key === 'Username' ? newVal : state.user.Username;
      const newPassword = key === 'Password' ? newVal : state.user.Password;

      try {
        await apiCall('updateProfile', {
          username: state.user.Username,
          newUsername, newPassword
        });
        state.user[key] = newVal;
        localStorage.setItem('pkp_user', JSON.stringify(state.user));
        toast('Profil diperbarui');
      } catch (e) {
        toast(e.message, 'error');
        inp.value = state.user[key];
      }
    });
  });
}

function profileField(label, value, readonly, key) {
  const id = 'f_' + (key || label);
  const cls = readonly
    ? 'bg-slate-50 text-slate-500 cursor-not-allowed'
    : 'bg-white';
  return `
    <div>
      <label for="${id}" class="block text-xs font-medium text-slate-500 mb-1">${escapeHtml(label)}</label>
      <input id="${id}" ${key ? `data-key="${key}"` : ''}
             value="${escapeHtml(value == null ? '' : value)}"
             ${readonly ? 'readonly' : ''}
             autocomplete="off" spellcheck="false"
             class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm ${cls}
                    focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10
                    outline-none transition-colors duration-150">
    </div>
  `;
}

function logout() {
  localStorage.removeItem('pkp_user');
  state.user = null;
  state.activeTab = '';
  $('#appView').classList.add('hidden');
  $('#loginView').classList.remove('hidden');
  $('#password').value = '';
}

/* ============ TEAM ============ */
async function renderTeam() {
  const main = $('#mainContent');
  main.innerHTML = '<div class="text-sm text-slate-500">Memuat tim…</div>';

  const [anggotaRes, masterRes] = await Promise.all([
    apiCall('getAnggota', { jenjang: state.user.Jenjang, bidang: state.user.Bidang }),
    apiCall('getMaster').catch(() => ({ rows: [] }))
  ]);

  state.teamRows = anggotaRes.rows.map(r => ({
    Jenjang: r.Jenjang, Bidang: r.Bidang,
    Nama: r.Nama, Tugas: r.Tugas, Status: r.Status || 'Aktif'
  }));
  state.master = masterRes.rows;
  state.teamDirty = false;

  const title = state.user.Bidang === 'All'
    ? `Tim Semua Bidang ${state.user.Jenjang}`
    : `Tim ${state.user.Bidang} ${state.user.Jenjang}`;

  main.innerHTML = `
    <section aria-label="Tim" class="space-y-3">
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-base font-semibold truncate">${escapeHtml(title)}</h2>
        <button type="button" id="addAnggotaBtn"
                class="shrink-0 rounded-xl bg-slate-900 text-white px-3 py-1.5 text-sm font-medium
                       hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-slate-900/40
                       focus-visible:ring-offset-2 transition-colors duration-150">
          + Tambah
        </button>
      </div>

      <div id="teamList" class="space-y-2"></div>

      <datalist id="masterNama">
        ${(state.master || []).map(m => `<option value="${escapeHtml(m.Nama)}"></option>`).join('')}
      </datalist>
    </section>
  `;

  renderTeamList();
  $('#addAnggotaBtn').addEventListener('click', addTeamRow);
}

function renderTeamList() {
  const list = $('#teamList');
  if (!state.teamRows.length) {
    list.innerHTML = '<p class="text-sm text-slate-500 text-center py-8">Belum ada anggota.</p>';
    return;
  }

  list.innerHTML = state.teamRows.map((r, i) => `
    <div class="bg-white rounded-xl border border-slate-200 p-3 space-y-2" data-idx="${i}">
      <div class="flex gap-2">
        <input type="text" data-field="Nama" list="masterNama"
               value="${escapeHtml(r.Nama)}" placeholder="Nama"
               aria-label="Nama anggota"
               class="flex-1 min-w-0 rounded-lg border border-slate-300 px-3 py-2 text-sm
                      focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10
                      outline-none transition-colors duration-150">
        <button type="button" data-action="delete"
                aria-label="Hapus anggota ${escapeHtml(r.Nama) || ''}"
                class="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50
                       focus-visible:ring-2 focus-visible:ring-red-500/30
                       transition-colors duration-150">
          ${ICONS.trash}
        </button>
      </div>
      <input type="text" data-field="Tugas"
             value="${escapeHtml(r.Tugas)}" placeholder="Tugas"
             aria-label="Tugas anggota"
             class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm
                    focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10
                    outline-none transition-colors duration-150">
      <div class="flex gap-2">
        <select data-field="Jenjang" aria-label="Jenjang"
                class="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm
                       focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10
                       outline-none transition-colors duration-150">
          ${['SMP','SMA','SMP-SMA','Putra','Putri'].map(j =>
            `<option ${j === r.Jenjang ? 'selected' : ''}>${j}</option>`).join('')}
        </select>
        <select data-field="Status" aria-label="Status"
                class="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm
                       focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10
                       outline-none transition-colors duration-150">
          <option ${r.Status === 'Aktif' ? 'selected' : ''}>Aktif</option>
          <option ${r.Status === 'Nonaktif' ? 'selected' : ''}>Nonaktif</option>
        </select>
      </div>
    </div>
  `).join('');

  // Delegation
  list.oninput = (e) => {
    const field = e.target.dataset.field;
    if (!field) return;
    const idx = Number(e.target.closest('[data-idx]').dataset.idx);
    state.teamRows[idx][field] = e.target.value;
    state.teamDirty = true;
  };

  list.onchange = (e) => {
    const field = e.target.dataset.field;
    if (!field) return;
    const idx = Number(e.target.closest('[data-idx]').dataset.idx);
    state.teamRows[idx][field] = e.target.value;
    state.teamDirty = true;

    if (field === 'Nama' && state.master) {
      const m = state.master.find(x => String(x.Nama) === e.target.value);
      if (m) {
        state.teamRows[idx].Tugas = m.Tugas || '';
        const row = e.target.closest('[data-idx]');
        const t = row.querySelector('[data-field="Tugas"]');
        if (t) t.value = m.Tugas || '';
      }
    }
  };

  list.onclick = (e) => {
    const btn = e.target.closest('[data-action="delete"]');
    if (!btn) return;
    const idx = Number(btn.closest('[data-idx]').dataset.idx);
    state.teamRows.splice(idx, 1);
    state.teamDirty = true;
    renderTeamList();
  };
}

function addTeamRow() {
  state.teamRows.push({
    Jenjang: state.user.Jenjang,
    Bidang: state.user.Bidang === 'All' ? '' : state.user.Bidang,
    Nama: '', Tugas: '', Status: 'Aktif'
  });
  state.teamDirty = true;
  renderTeamList();
}

async function autoSaveAnggota() {
  if (!state.teamDirty) return;
  const rows = state.teamRows
    .filter(r => r.Nama && r.Nama.trim())
    .map(r => ({
      Jenjang: r.Jenjang,
      Bidang: r.Bidang || (state.user.Bidang === 'All' ? 'All' : state.user.Bidang),
      Nama: r.Nama.trim(),
      Tugas: r.Tugas || '',
      Status: r.Status || 'Aktif'
    }));

  try {
    await apiCall('saveAnggota', {
      jenjang: state.user.Jenjang,
      bidang: state.user.Bidang,
      rows
    });
    state.teamDirty = false;
    toast('Perubahan tim tersimpan');
  } catch (e) {
    toast(e.message, 'error');
  }
}

/* ============ CREAT (Scoring) ============ */
async function renderCreat() {
  const main = $('#mainContent');
  main.innerHTML = '<div class="text-sm text-slate-500">Memuat data…</div>';

  if (!state.periode) {
    main.innerHTML = `
      <section class="bg-white rounded-2xl border border-slate-200 p-6 text-center">
        <p class="text-sm text-slate-500">Belum ada periode di sheet Master.</p>
      </section>`;
    return;
  }

  const [anggotaRes, scoringRes] = await Promise.all([
    apiCall('getAnggota', { jenjang: state.user.Jenjang, bidang: state.user.Bidang }),
    apiCall('getScoring', { jenjang: state.user.Jenjang, bidang: state.user.Bidang, periode: state.periode })
  ]);

  const active = anggotaRes.rows.filter(r => r.Status === 'Aktif');
  const scoreMap = {};
  scoringRes.rows.forEach(r => { scoreMap[r.Nama] = r; });

  state.creatRows = active.map(a => {
    const s = scoreMap[a.Nama] || {};
    return {
      Nama: a.Nama,
      Tugas: a.Tugas,
      Bidang: a.Bidang,
      Jenjang: a.Jenjang,
      KP: normScore(s.KP),
      MJ: normScore(s.MJ),
      KS: normScore(s.KS),
      KM: normScore(s.KM),
      SK: normScore(s.SK),
      KD: normScore(s.KD)
    };
  });

  renderCreatForm();
}

function normScore(v) {
  const n = Number(v);
  return (n >= 1 && n <= 4) ? n : '';
}

function renderCreatForm() {
  const main = $('#mainContent');
  const title = `Laporan ${state.user.Bidang} ${state.user.Jenjang}`;

  main.innerHTML = `
    <section aria-label="Creat" class="space-y-3">
      <h2 class="text-base font-semibold">${escapeHtml(title)}</h2>

      <div class="bg-white rounded-2xl border border-slate-200 p-4">
        <label for="periodeSelect" class="block text-xs font-medium text-slate-500 mb-1">Periode</label>
        <select id="periodeSelect"
                class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm
                       focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10
                       outline-none transition-colors duration-150">
          ${state.periodes.map(p =>
            `<option ${p === state.periode ? 'selected' : ''}>${escapeHtml(p)}</option>`
          ).join('')}
        </select>
      </div>

      <div class="overflow-x-auto -mx-4 px-4">
        <table class="min-w-full bg-white rounded-2xl border border-slate-200 text-sm">
          <thead class="bg-slate-50">
            <tr>
              <th class="sticky-col bg-slate-50 text-left px-3 py-2 font-medium rounded-tl-2xl">Nama</th>
              <th class="text-left px-3 py-2 font-medium">Tugas</th>
              ${['KP','MJ','KS','KM','SK','KD'].map(k =>
                `<th class="px-2 py-2 font-medium text-center">${k}</th>`).join('')}
              <th class="px-2 py-2 font-medium text-center">Total</th>
              <th class="px-2 py-2 font-medium text-center rounded-tr-2xl">K</th>
            </tr>
          </thead>
          <tbody id="creatBody"></tbody>
        </table>
      </div>

      <div class="flex gap-2">
        <button type="button" id="resetBtn"
                class="flex-1 rounded-xl border border-slate-300 bg-white text-slate-700
                       py-2.5 text-sm font-medium hover:bg-slate-50
                       focus-visible:ring-2 focus-visible:ring-slate-900/30
                       transition-colors duration-150">
          Reset
        </button>
        <button type="button" id="saveBtn"
                class="flex-1 rounded-xl bg-slate-900 text-white py-2.5 text-sm font-medium
                       hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed
                       focus-visible:ring-2 focus-visible:ring-slate-900/40 focus-visible:ring-offset-2
                       transition-colors duration-150">
          Simpan
        </button>
      </div>
    </section>
  `;

  renderCreatBody();

  $('#periodeSelect').addEventListener('change', async (e) => {
    state.periode = e.target.value;
    await renderCreat();
  });
  $('#resetBtn').addEventListener('click', resetScores);
  $('#saveBtn').addEventListener('click', saveScores);
}

function renderCreatBody() {
  const body = $('#creatBody');
  if (!state.creatRows.length) {
    body.innerHTML = `
      <tr>
        <td colspan="10" class="px-3 py-8 text-center text-slate-500">
          Belum ada anggota aktif.
        </td>
      </tr>`;
    return;
  }

  body.innerHTML = state.creatRows.map((r, i) => {
    const total = calcTotal(r);
    const k = calcK(total);
    return `
      <tr class="border-t border-slate-100" data-idx="${i}">
        <td class="sticky-col bg-white px-3 py-2 whitespace-nowrap">${escapeHtml(r.Nama)}</td>
        <td class="px-3 py-2 text-slate-500 whitespace-nowrap">${escapeHtml(r.Tugas)}</td>
        ${['KP','MJ','KS','KM','SK','KD'].map(f => `
          <td class="px-1 py-1 text-center">
            <select data-field="${f}"
                    aria-label="${f} untuk ${escapeHtml(r.Nama)}"
                    class="w-14 rounded-lg border border-slate-300 px-1 py-1 text-sm text-center
                           focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10
                           outline-none transition-colors duration-150">
              <option value="">-</option>
              ${[1,2,3,4].map(v =>
                `<option value="${v}" ${String(r[f]) === String(v) ? 'selected' : ''}>${v}</option>`
              ).join('')}
            </select>
          </td>
        `).join('')}
        <td class="px-2 py-2 text-center font-semibold tabular-nums" data-total>${total || '-'}</td>
        <td class="px-2 py-2 text-center font-semibold" data-k>${k || '-'}</td>
      </tr>
    `;
  }).join('');

  $$('select[data-field]', body).forEach(sel => {
    sel.addEventListener('change', onScoreChange);
  });
}

function onScoreChange(e) {
  const tr = e.target.closest('tr');
  const idx = Number(tr.dataset.idx);
  const field = e.target.dataset.field;
  state.creatRows[idx][field] = e.target.value;

  const r = state.creatRows[idx];
  const total = calcTotal(r);
  const k = calcK(total);

  tr.querySelector('[data-total]').textContent = total || '-';
  tr.querySelector('[data-k]').textContent = k || '-';
}

function calcTotal(r) {
  const KP = Number(r.KP) || 0, MJ = Number(r.MJ) || 0, KS = Number(r.KS) || 0;
  const KM = Number(r.KM) || 0, SK = Number(r.SK) || 0, KD = Number(r.KD) || 0;
  return 15*KP + 20*MJ + 15*KS + 20*KM + 15*SK + 15*KD;
}

function calcK(total) {
  if (total >= 330 && total <= 400) return 'A';
  if (total >= 260 && total <= 329) return 'B';
  if (total >= 200 && total <= 259) return 'C';
  if (total >= 100 && total <= 199) return 'D';
  return '';
}

function resetScores() {
  state.creatRows.forEach(r => {
    ['KP','MJ','KS','KM','SK','KD'].forEach(f => { r[f] = ''; });
  });
  renderCreatBody();
  toast('Skor direset');
}

async function saveScores() {
  const btn = $('#saveBtn');
  btn.disabled = true;
  btn.textContent = 'Menyimpan…';

  const rows = state.creatRows.map(r => ({
    Nama: r.Nama, Tugas: r.Tugas, Bidang: r.Bidang,
    KP: Number(r.KP) || 0, MJ: Number(r.MJ) || 0, KS: Number(r.KS) || 0,
    KM: Number(r.KM) || 0, SK: Number(r.SK) || 0, KD: Number(r.KD) || 0
  }));

  try {
    await apiCall('saveScoring', {
      jenjang: state.user.Jenjang,
      bidang: state.user.Bidang,
      periode: state.periode,
      penilai: state.user.Nama,
      rows
    });
    showPreview();
  } catch (e) {
    toast(e.message, 'error');
    if (btn.isConnected) {
      btn.disabled = false;
      btn.textContent = 'Simpan';
    }
  }
}

function showPreview() {
  const totalRows = state.creatRows.length;
  const filled = state.creatRows.filter(r => calcTotal(r) > 0).length;
  const main = $('#mainContent');

  main.innerHTML = `
    <section aria-label="Preview" class="space-y-3">
      <h2 class="text-base font-semibold">Tersimpan</h2>
      <div class="bg-white rounded-2xl border border-slate-200 p-6 text-center">
        <div class="w-12 h-12 mx-auto rounded-full bg-green-100 text-green-700
                    flex items-center justify-center">
          ${ICONS.check}
        </div>
        <p class="mt-3 text-sm font-medium tabular-nums">
          ${filled} dari ${totalRows} anggota tersimpan
        </p>
        <p class="text-xs text-slate-500 mt-1">
          Periode ${escapeHtml(state.periode)}
        </p>
        <button type="button" id="backBtn"
                class="mt-4 rounded-xl bg-slate-900 text-white px-4 py-2 text-sm font-medium
                       hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-slate-900/40
                       focus-visible:ring-offset-2 transition-colors duration-150">
          Kembali ke Form
        </button>
      </div>
    </section>
  `;

  $('#backBtn').addEventListener('click', renderCreat);
}

/* ============ LINK (SOP / Folder) ============ */
async function renderLink(tab, url) {
  const main = $('#mainContent');
  main.innerHTML = `
    <section aria-label="${escapeHtml(tab)}" class="space-y-3">
      <h2 class="text-base font-semibold">${escapeHtml(tab)}</h2>
      <div class="bg-white rounded-2xl border border-slate-200 p-6 text-center">
        <p class="text-sm text-slate-500">Membuka ${escapeHtml(tab)}…</p>
        ${url
          ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"
                class="mt-4 inline-block rounded-xl bg-slate-900 text-white px-4 py-2
                       text-sm font-medium hover:bg-slate-800
                       focus-visible:ring-2 focus-visible:ring-slate-900/40 focus-visible:ring-offset-2
                       transition-colors duration-150">
               Buka ${escapeHtml(tab)}
             </a>`
          : `<p class="mt-2 text-xs text-red-600">Link ${escapeHtml(tab)} belum dikonfigurasi.</p>`
        }
      </div>
    </section>
  `;
  if (url) window.open(url, '_blank', 'noopener');
}