/* ===================================================
 * RAPOR PKP - Frontend Logic
 * =================================================== */

const CRITERIA = [
  { key: 'kepemimpinan',     label: 'Kepemimpinan' },
  { key: 'manajerial',       label: 'Manajerial' },
  { key: 'kerjasama',        label: 'Kerjasama' },
  { key: 'kemandirian',      label: 'Kemandirian' },
  { key: 'sosialKeagamaan',  label: 'Sosial Keagamaan' },
  { key: 'kedisiplinan',     label: 'Kedisiplinan' }
];

/* ✅ Daftar 12 periode penilaian */
const PERIODE_LIST = [
  '24 Jan - 23 Feb',
  '24 Feb - 23 Mar',
  '24 Mar - 23 Apr',
  '24 Apr - 23 Mei',
  '24 Mei - 23 Jun',
  '24 Jun - 23 Jul',
  '24 Jul - 23 Ags',
  '24 Ags - 23 Sep',
  '24 Sep - 23 Okt',
  '24 Okt - 23 Nov',
  '24 Nov - 23 Des',
  '24 Des - 23 Jan'
];

const App = {
  state: {
    config: null,
    user: null,
    page: 'create',
    anggota: [],
    scores: {},         // { "REL-xxx:key": number }
    periode: '',
    loading: false
  },

  /* ---------- INIT ---------- */
  async init() {
    this.state.periode = this._defaultPeriode();
    try {
      const res = await Api.config();
      if (res.success) this.state.config = res.data;
    } catch (e) { console.warn('config load failed', e); }

    try {
      const saved = localStorage.getItem('rapor_pkp_user');
      if (saved) this.state.user = JSON.parse(saved);
    } catch (e) {}

    if (this.state.user) this.state.page = 'create';
    this.render();
  },

  /* ✅ Auto-detect periode aktif berdasarkan tanggal hari ini */
  _defaultPeriode() {
    const d = new Date();
    const day = d.getDate();
    let monthIdx = d.getMonth(); // 0 = Jan ... 11 = Des
    if (day < 24) monthIdx = (monthIdx + 11) % 12; // wrap ke bulan sebelumnya
    return PERIODE_LIST[monthIdx];
  },

  _saveUser() {
    if (this.state.user) localStorage.setItem('rapor_pkp_user', JSON.stringify(this.state.user));
    else localStorage.removeItem('rapor_pkp_user');
  },

  /* ---------- RENDER ROOT ---------- */
  render() {
    const root = document.getElementById('app');
    if (!this.state.user) root.innerHTML = this.renderLogin();
    else root.innerHTML = this.renderMain();
    this.attachEvents();
    if (this.state.user && this.state.page === 'create') this.loadCreateData();
  },

  /* ---------- LOGIN ---------- */
  renderLogin() {
    const c = this.state.config || {};
    const year = new Date().getFullYear();
    return `
      <div class="min-h-screen flex items-center justify-center p-4
                  bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div class="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6 sm:p-8">
          <div class="flex flex-col items-center mb-6">
            <div class="w-24 h-24 rounded-full bg-white border-2 border-slate-200 p-2
                        shadow-md overflow-hidden flex items-center justify-center">
              <img src="${c.logoUrl || ''}" alt="Logo"
                   class="w-full h-full object-contain rounded-full">
            </div>
            <h1 class="mt-4 text-xl font-bold text-slate-800 text-center">
              ${c.namaApp || 'Rapor PKP'}
            </h1>
            <p class="text-sm text-slate-500 text-center mt-1">
              ${c.deskripsi || 'Laporan Penilaian Kinerja Pegawai'}
            </p>
          </div>

          <form id="loginForm" class="space-y-4">
            <input type="text" id="username" placeholder="Username"
                   autocomplete="username"
                   class="w-full px-4 py-3 rounded-lg border border-slate-200
                          focus:border-blue-500 focus:ring-2 focus:ring-blue-100
                          outline-none text-sm transition">
            <div class="relative">
              <input type="password" id="password" placeholder="Password"
                     autocomplete="current-password"
                     class="w-full px-4 py-3 pr-12 rounded-lg border border-slate-200
                            focus:border-blue-500 focus:ring-2 focus:ring-blue-100
                            outline-none text-sm transition">
              <button type="button" id="togglePwd"
                      class="absolute right-2 top-1/2 -translate-y-1/2 p-2
                             text-slate-400 hover:text-slate-700 transition">
                <svg id="eyeIcon" xmlns="http://www.w3.org/2000/svg"
                     width="20" height="20" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" stroke-width="2" stroke-linecap="round"
                     stroke-linejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </button>
            </div>
            <div id="loginError"
                 class="hidden text-sm text-red-600 text-center bg-red-50 py-2 rounded-lg"></div>
            <button type="submit"
                    class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold
                           py-3 rounded-lg transition shadow-sm">
              Masuk
            </button>
          </form>

          <p class="mt-6 text-xs text-center text-slate-400">
            &copy; ${year} : Rahadi S.
          </p>
        </div>
      </div>
    `;
  },

  /* ---------- MAIN LAYOUT ---------- */
  renderMain() {
    const u = this.state.user;
    let content = '';
    if (this.state.page === 'profile') content = this.renderProfile();
    else if (this.state.page === 'file') content = this.renderFile();
    else content = this.renderCreate();

    return `
      <div class="min-h-screen flex flex-col">
        <header class="sticky top-0 bg-white/90 backdrop-blur border-b border-slate-100 z-20">
          <div class="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
            <div class="w-9 h-9 rounded-full bg-white border border-slate-200 p-1
                        overflow-hidden flex items-center justify-center">
              <img src="${(this.state.config||{}).logoUrl || ''}"
                   class="w-full h-full object-contain rounded-full" alt="Logo">
            </div>
            <div class="flex-1 min-w-0">
              <h1 class="text-sm font-bold text-slate-800 truncate">
                ${(this.state.config||{}).namaApp || 'Rapor PKP'}
              </h1>
              <p class="text-[11px] text-slate-500 truncate">
                ${u.nama} • ${u.jabatan}
              </p>
            </div>
          </div>
        </header>

        <main class="flex-1 max-w-3xl mx-auto w-full px-4 pb-28 pt-4">
          ${content}
        </main>

        <nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100
                    z-30 pb-safe">
          <div class="max-w-3xl mx-auto px-4 grid grid-cols-3">
            ${this._navBtn('profile', 'Profile',
              'M12 12a4 4 0 100-8 4 4 0 000 8zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z')}
            ${this._navBtn('create', 'Create', 'M12 5v14M5 12h14')}
            ${this._navBtn('file', 'File',
              'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM14 2v6h6')}
          </div>
        </nav>
      </div>
    `;
  },

  _navBtn(page, label, path) {
    const active = this.state.page === page;
    return `
      <button data-nav="${page}"
              class="flex flex-col items-center py-2.5 transition
                     ${active ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'}">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22"
             viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="${path}"/>
        </svg>
        <span class="text-[11px] mt-0.5 font-medium">${label}</span>
      </button>
    `;
  },

  /* ---------- PROFILE ---------- */
  renderProfile() {
    const u = this.state.user;
    return `
      <div class="space-y-4">
        <div class="bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center">
          <div class="w-28 h-28 rounded-full bg-slate-100 border-4 border-white
                      shadow flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60"
                 viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
                 class="text-slate-400">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <h2 class="mt-4 text-lg font-bold text-slate-800">${u.nama}</h2>
          <p class="text-sm text-slate-500">${u.jabatan} • ${u.bidang}</p>

          <button id="logoutBtn"
                  class="mt-5 flex items-center gap-2 px-4 py-2 bg-red-50
                         hover:bg-red-100 text-red-600 rounded-lg text-sm
                         font-medium transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                 viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>
            </svg>
            Logout
          </button>
        </div>

        <div class="bg-white rounded-2xl shadow-sm p-5 space-y-4">
          <h3 class="text-sm font-bold text-slate-700">Data User</h3>
          <div class="space-y-3">
            <div>
              <label class="text-xs text-slate-500">Username</label>
              <input type="text" value="${u.username}" readonly
                     class="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200
                            bg-slate-50 text-sm text-slate-700">
            </div>
            <div>
              <label class="text-xs text-slate-500">Password</label>
              <input type="text" id="pPassword" value="${u.password || ''}"
                     class="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 text-sm">
            </div>
            <div>
              <label class="text-xs text-slate-500">Nama</label>
              <input type="text" id="pNama" value="${u.nama || ''}"
                     class="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 text-sm">
            </div>
            <div>
              <label class="text-xs text-slate-500">Jabatan</label>
              <input type="text" value="${u.jabatan || ''}" readonly
                     class="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200
                            bg-slate-50 text-sm text-slate-700">
            </div>
            <div>
              <label class="text-xs text-slate-500">Bidang</label>
              <input type="text" value="${u.bidang || ''}" readonly
                     class="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200
                            bg-slate-50 text-sm text-slate-700">
            </div>
            <button id="saveProfileBtn"
                    class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium
                           py-2.5 rounded-lg text-sm transition">
              Simpan Perubahan
            </button>
          </div>
        </div>
      </div>
    `;
  },

  /* ---------- CREATE ---------- */
  renderCreate() {
    const u = this.state.user;
    const bidangText = u.bidang === 'ALL' ? '' : u.bidang;
    const judul = ('Laporan ' + u.jabatan + ' ' + bidangText).trim();
    return `
      <div class="space-y-4">
        <div class="bg-white rounded-2xl shadow-sm p-5">
          <h2 class="text-lg font-bold text-slate-800">${judul}</h2>
          <p class="text-xs text-slate-500 mt-1">Penilai: ${u.nama}</p>
          <div class="mt-3">
            <label class="text-xs text-slate-500">Periode</label>
            <select id="periodeInput"
                    class="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200
                           text-sm focus:border-blue-500 outline-none bg-white">
              ${PERIODE_LIST.map(p => `
                <option value="${p}" ${p === this.state.periode ? 'selected' : ''}>${p}</option>
              `).join('')}
            </select>
          </div>
        </div>

        <div class="bg-white rounded-2xl shadow-sm p-5">
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-sm font-bold text-slate-700">
              ${u.jabatan === 'Kepsek' ? 'Daftar Kepala Bidang' : 'Anggota Bidang'}
            </h3>
            <button id="addAnggotaBtn"
                    class="flex items-center gap-1 text-xs bg-blue-50 hover:bg-blue-100
                           text-blue-600 px-3 py-1.5 rounded-lg font-medium transition">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"
                   viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 5v14M5 12h14"/>
              </svg>
              Tambah
            </button>
          </div>
          <div id="anggotaList" class="space-y-2"></div>
        </div>

        <div class="bg-white rounded-2xl shadow-sm p-5">
          <h3 class="text-sm font-bold text-slate-700 mb-3">Penilaian</h3>
          <div id="penilaianTable" class="overflow-x-auto"></div>
        </div>

        <div class="flex gap-2">
          <button id="resetBtn"
                  class="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700
                         font-medium py-3 rounded-lg text-sm transition">
            Reset
          </button>
          <button id="saveBtn"
                  class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium
                         py-3 rounded-lg text-sm transition">
            Simpan
          </button>
        </div>

        <button id="printBtn"
                class="w-full bg-green-600 hover:bg-green-700 text-white font-medium
                       py-3 rounded-lg text-sm transition flex items-center
                       justify-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
               viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v8H6z"/>
          </svg>
          Cetak / Simpan PDF
        </button>
      </div>
    `;
  },

  /* ---------- FILE ---------- */
  renderFile() {
    const url = (this.state.config || {}).sop || '#';
    return `
      <div class="bg-white rounded-2xl shadow-sm p-6 text-center space-y-4">
        <div class="w-16 h-16 mx-auto rounded-full bg-blue-50 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"
               viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
               class="text-blue-600">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z"/>
            <path d="M14 2v6h6"/>
          </svg>
        </div>
        <h3 class="text-lg font-bold text-slate-800">File & Dokumen</h3>
        <p class="text-sm text-slate-500">Buka SOP / Lampiran</p>
        <a href="${url}" target="_blank" rel="noopener"
           class="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700
                  text-white font-medium px-5 py-2.5 rounded-lg text-sm transition">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
               viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
          </svg>
          Buka File
        </a>
      </div>
    `;
  },

  /* ---------- EVENTS ---------- */
  attachEvents() {
    // --- Login form ---
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const u = document.getElementById('username').value.trim();
        const p = document.getElementById('password').value;
        const errEl = document.getElementById('loginError');
        errEl.classList.add('hidden');
        try {
          const res = await Api.login(u, p);
          if (res.success) {
            this.state.user = res.data;
            this.state.page = 'create';
            this._saveUser();
            this.render();
          } else {
            errEl.textContent = res.message || 'Login gagal';
            errEl.classList.remove('hidden');
          }
        } catch (err) {
          errEl.textContent = 'Tidak dapat terhubung: ' + err.message;
          errEl.classList.remove('hidden');
        }
      });

      const toggleBtn = document.getElementById('togglePwd');
      const eyeIcon = document.getElementById('eyeIcon');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          const pwd = document.getElementById('password');
          const isPwd = pwd.type === 'password';
          pwd.type = isPwd ? 'text' : 'password';
          eyeIcon.innerHTML = isPwd
            ? '<path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22"/>'
            : '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
        });
      }
    }

    // --- Nav buttons ---
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.state.page = btn.dataset.nav;
        this.render();
      });
    });

    // --- Logout ---
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        if (!confirm('Yakin ingin logout?')) return;
        this.state.user = null;
        this._saveUser();
        this.render();
      });
    }

    // --- Save profile ---
    const saveProfileBtn = document.getElementById('saveProfileBtn');
    if (saveProfileBtn) {
      saveProfileBtn.addEventListener('click', async () => {
        const password = document.getElementById('pPassword').value;
        const nama     = document.getElementById('pNama').value.trim();
        try {
          const res = await Api.updateUser({
            userId: this.state.user.userId, password, nama
          });
          if (res.success) {
            this.state.user.password = password;
            this.state.user.nama = nama;
            this._saveUser();
            alert('Berhasil disimpan');
            this.render();
          } else alert(res.message || 'Gagal');
        } catch (e) { alert('Error: ' + e.message); }
      });
    }

    // --- Create page events ---
    if (this.state.page === 'create' && this.state.user) {
      const addBtn = document.getElementById('addAnggotaBtn');
      if (addBtn) addBtn.onclick = () => this.openAnggotaModal(null);

      const resetBtn = document.getElementById('resetBtn');
      if (resetBtn) resetBtn.onclick = () => {
        if (!confirm('Reset semua nilai?')) return;
        this.state.scores = {};
        this.renderPenilaianTable();
      };

      const saveBtn = document.getElementById('saveBtn');
      if (saveBtn) saveBtn.onclick = () => this.saveReport();

      const printBtn = document.getElementById('printBtn');
      if (printBtn) printBtn.onclick = () => this.printReport();
    }
  },

  /* ---------- LOAD CREATE DATA ---------- */
  async loadCreateData() {
    const u = this.state.user;
    if (!u) return;
    const isKepsek = String(u.jabatan).toLowerCase() === 'kepsek'
                  || String(u.jabatan).toLowerCase() === 'admin';
    let bidangFilter = isKepsek ? '' : u.bidang;
    let peranFilter  = isKepsek ? 'Kabid' : 'Anggota';

    try {
      const res = await Api.getAnggota(bidangFilter, peranFilter);
      if (res.success) {
        this.state.anggota = res.data;
        this.renderAnggotaList();
        this.renderPenilaianTable();
      }
    } catch (e) { console.error(e); }
  },

  /* ---------- ANGGOTA LIST ---------- */
  renderAnggotaList() {
    const container = document.getElementById('anggotaList');
    if (!container) return;
    if (!this.state.anggota.length) {
      container.innerHTML =
        '<p class="text-sm text-slate-400 text-center py-4">Belum ada anggota</p>';
      return;
    }
    container.innerHTML = this.state.anggota.map((a) => `
      <div class="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
        <div class="min-w-0 flex-1">
          <p class="text-sm font-medium text-slate-800 truncate">${a.nama}</p>
          <p class="text-xs text-slate-500 truncate">${a.tugas}</p>
        </div>
        <div class="flex gap-1 shrink-0">
          <button data-edit-anggota="${a.relasiId}"
                  class="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                 viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
          <button data-del-anggota="${a.relasiId}"
                  class="p-1.5 text-red-600 hover:bg-red-50 rounded transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                 viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
            </svg>
          </button>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('[data-edit-anggota]').forEach((btn) => {
      btn.onclick = () => {
        const a = this.state.anggota.find((x) => x.relasiId === btn.dataset.editAnggota);
        if (a) this.openAnggotaModal(a);
      };
    });
    container.querySelectorAll('[data-del-anggota]').forEach((btn) => {
      btn.onclick = async () => {
        if (!confirm('Nonaktifkan anggota ini?')) return;
        try {
          const res = await Api.deleteAnggota(btn.dataset.delAnggota);
          if (res.success) {
            alert('Berhasil dinonaktifkan');
            this.loadCreateData();
          } else alert(res.message);
        } catch (e) { alert('Error: ' + e.message); }
      };
    });
  },

  /* ---------- MODAL ANGGOTA ---------- */
  openAnggotaModal(anggota) {
    const isEdit = !!anggota;
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl p-5 w-full max-w-md">
        <h3 class="text-lg font-bold text-slate-800 mb-4">
          ${isEdit ? 'Edit' : 'Tambah'} Anggota
        </h3>
        <div class="space-y-3">
          <div>
            <label class="text-xs text-slate-500">Nama</label>
            <input type="text" id="mNama" value="${anggota ? anggota.nama : ''}"
                   class="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 text-sm">
          </div>
          <div>
            <label class="text-xs text-slate-500">Tugas</label>
            <input type="text" id="mTugas" value="${anggota ? anggota.tugas : ''}"
                   class="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 text-sm">
          </div>
          <div>
            <label class="text-xs text-slate-500">Bidang</label>
            <input type="text" id="mBidang"
                   value="${anggota ? anggota.bidang : (this.state.user.bidang === 'ALL' ? '' : this.state.user.bidang)}"
                   class="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 text-sm">
          </div>
          <div>
            <label class="text-xs text-slate-500">Peran</label>
            <select id="mPeran"
                    class="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 text-sm">
              <option value="Anggota" ${(!anggota || anggota.peran === 'Anggota') ? 'selected' : ''}>Anggota</option>
              <option value="Kabid" ${(anggota && anggota.peran === 'Kabid') ? 'selected' : ''}>Kabid</option>
            </select>
          </div>
        </div>
        <div class="flex gap-2 mt-5">
          <button id="mCancel"
                  class="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700
                         font-medium py-2.5 rounded-lg text-sm transition">Batal</button>
          <button id="mSave"
                  class="flex-1 bg-blue-600 hover:bg-blue-700 text-white
                         font-medium py-2.5 rounded-lg text-sm transition">Simpan</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('#mCancel').onclick = () => modal.remove();
    modal.querySelector('#mSave').onclick = async () => {
      const nama   = modal.querySelector('#mNama').value.trim();
      const tugas  = modal.querySelector('#mTugas').value.trim();
      const bidang = modal.querySelector('#mBidang').value.trim();
      const peran  = modal.querySelector('#mPeran').value;
      if (!nama)  { alert('Nama wajib diisi'); return; }
      if (!bidang){ alert('Bidang wajib diisi'); return; }
      const data = {
        relasiId: anggota ? anggota.relasiId : undefined,
        bidang, nama, tugas, peran,
        status: 'Aktif'
      };
      modal.remove();
      try {
        const res = await Api.saveAnggota(data);
        if (res.success) this.loadCreateData();
        else alert(res.message);
      } catch (e) { alert('Error: ' + e.message); }
    };
  },

  /* ---------- PENILAIAN TABLE ---------- */
  renderPenilaianTable() {
    const container = document.getElementById('penilaianTable');
    if (!container) return;
    if (!this.state.anggota.length) {
      container.innerHTML =
        '<p class="text-sm text-slate-400 text-center py-4">Tambahkan anggota terlebih dahulu</p>';
      return;
    }

    let html = '<table class="w-full text-xs border-collapse">';
    html += '<thead><tr class="bg-slate-50 text-slate-600">';
    html += '<th class="p-2 border text-left">No</th>';
    html += '<th class="p-2 border text-left">Nama</th>';
    html += '<th class="p-2 border text-left">Tugas</th>';
    CRITERIA.forEach((c) => {
      html += `<th class="p-2 border">${c.label.split(' ')[0].slice(0, 6)}</th>`;
    });
    html += '<th class="p-2 border">Total</th>';
    html += '<th class="p-2 border">Kriteria</th>';
    html += '</tr></thead><tbody>';

    this.state.anggota.forEach((a, idx) => {
      html += '<tr>';
      html += `<td class="p-2 border text-center">${idx + 1}</td>`;
      html += `<td class="p-2 border">${a.nama}</td>`;
      html += `<td class="p-2 border">${a.tugas}</td>`;
      CRITERIA.forEach((c) => {
        html += '<td class="p-1 border">';
        html += `<input type="number" min="0" max="100"
                  data-score="${a.relasiId}:${c.key}"
                  value="${this.getScore(a.relasiId, c.key)}"
                  class="w-14 px-1 py-1 border rounded text-center text-xs
                         focus:border-blue-500 outline-none">`;
        html += '</td>';
      });
      const total = this.calcTotal(a.relasiId);
      html += `<td class="p-2 border text-center font-bold"
                    data-total="${a.relasiId}">${total}</td>`;
      html += `<td class="p-2 border text-center font-semibold"
                    data-kriteria="${a.relasiId}">${this.getKriteriaLabel(total)}</td>`;
      html += '</tr>';
    });
    html += '</tbody></table>';
    container.innerHTML = html;

    container.querySelectorAll('[data-score]').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const parts = e.target.dataset.score.split(':');
        const relasiId = parts[0];
        const key = parts[1];
        this.setScore(relasiId, key, Math.max(0, Math.min(100, Number(e.target.value) || 0)));
        const total = this.calcTotal(relasiId);
        const totalEl = container.querySelector(`[data-total="${relasiId}"]`);
        if (totalEl) totalEl.textContent = total;
        const kritEl = container.querySelector(`[data-kriteria="${relasiId}"]`);
        if (kritEl) {
          kritEl.textContent = this.getKriteriaLabel(total);
          const k = this.getKriteria(total);
          kritEl.className = 'p-2 border text-center font-semibold ' +
            (k === 'A' ? 'text-green-600' :
             k === 'B' ? 'text-blue-600' :
             k === 'C' ? 'text-amber-600' : 'text-red-600');
        }
      });
    });
  },

  getScore(relasiId, key) {
    return this.state.scores[`${relasiId}:${key}`] || 0;
  },
  setScore(relasiId, key, val) {
    this.state.scores[`${relasiId}:${key}`] = val;
  },
  calcTotal(relasiId) {
    let total = 0;
    CRITERIA.forEach((c) => { total += this.getScore(relasiId, c.key); });
    return total;
  },
  getKriteria(total) {
    if (total >= 330) return 'A';
    if (total >= 260) return 'B';
    if (total >= 200) return 'C';
    return 'D';
  },
  getKriteriaLabel(total) {
    const map = { A: 'A - Baik Sekali', B: 'B - Baik', C: 'C - Cukup', D: 'D - Kurang' };
    return map[this.getKriteria(total)];
  },

  /* ---------- SAVE REPORT ---------- */
  async saveReport() {
    if (!this.state.anggota.length) {
      alert('Belum ada anggota untuk dinilai');
      return;
    }
    const periode = (document.getElementById('periodeInput') || {}).value || this.state.periode;
    const u = this.state.user;
    const items = this.state.anggota.map((a) => ({
      nama: a.nama,
      tugas: a.tugas,
      kepemimpinan: this.getScore(a.relasiId, 'kepemimpinan'),
      manajerial:   this.getScore(a.relasiId, 'manajerial'),
      kerjasama:    this.getScore(a.relasiId, 'kerjasama'),
      kemandirian:  this.getScore(a.relasiId, 'kemandirian'),
      sosialKeagamaan: this.getScore(a.relasiId, 'sosialKeagamaan'),
      kedisiplinan: this.getScore(a.relasiId, 'kedisiplinan')
    }));
    const payload = {
      periode: periode,
      bidang:  u.bidang === 'ALL' ? 'ALL' : u.bidang,
      penilai: u.nama,
      items:   items
    };
    try {
      const res = await Api.saveReport(payload);
      if (res.success) {
        alert('✅ ' + res.message);
        this.state.periode = periode;
      } else alert('❌ ' + res.message);
    } catch (e) { alert('Error: ' + e.message); }
  },

  /* ---------- PRINT ---------- */
  printReport() {
    const u = this.state.user;
    const c = this.state.config || {};
    const periode = (document.getElementById('periodeInput') || {}).value || this.state.periode;

    const rowsHtml = this.state.anggota.map((a, idx) => {
      const total = this.calcTotal(a.relasiId);
      return `
        <tr>
          <td>${idx + 1}</td>
          <td>${a.nama}</td>
          <td>${a.tugas}</td>
          <td>${this.getScore(a.relasiId, 'kepemimpinan')}</td>
          <td>${this.getScore(a.relasiId, 'manajerial')}</td>
          <td>${this.getScore(a.relasiId, 'kerjasama')}</td>
          <td>${this.getScore(a.relasiId, 'kemandirian')}</td>
          <td>${this.getScore(a.relasiId, 'sosialKeagamaan')}</td>
          <td>${this.getScore(a.relasiId, 'kedisiplinan')}</td>
          <td><b>${total}</b></td>
          <td>${this.getKriteriaLabel(total)}</td>
        </tr>
      `;
    }).join('');

    const printArea = document.getElementById('printArea');
    printArea.innerHTML = `
      <div style="font-family: Arial, sans-serif;">
        <div style="display:flex;align-items:center;gap:12px;border-bottom:2px solid #333;padding-bottom:12px;">
          <img src="${c.logoUrl || ''}" alt="Logo" style="width:60px;height:60px;object-fit:contain;">
          <div>
            <h1 style="font-size:16px;margin:0;">${c.namaApp || 'Rapor PKP'}</h1>
            <p style="margin:0;font-size:11px;">${c.deskripsi || ''}</p>
          </div>
        </div>
        <h2 style="text-align:center;font-size:14px;margin-top:12px;">
          Laporan Penilaian Kinerja
        </h2>
        <p style="font-size:11px;margin:6px 0;">
          Periode: ${periode} &nbsp;|&nbsp;
          Bidang: ${u.bidang === 'ALL' ? 'Semua Bidang' : u.bidang} &nbsp;|&nbsp;
          Penilai: ${u.nama}
        </p>
        <table>
          <thead>
            <tr>
              <th rowspan="2">No</th>
              <th rowspan="2">Nama</th>
              <th rowspan="2">Tugas</th>
              <th colspan="6">Aspek Penilaian</th>
              <th rowspan="2">Total</th>
              <th rowspan="2">Kriteria</th>
            </tr>
            <tr>
              <th>Kepemimpinan</th>
              <th>Manajerial</th>
              <th>Kerjasama</th>
              <th>Kemandirian</th>
              <th>Sosial Keagamaan</th>
              <th>Kedisiplinan</th>
            </tr>
          </thead>
          <tbody>${rowsHtml || '<tr><td colspan="11" style="text-align:center;">Belum ada data</td></tr>'}</tbody>
        </table>
        <div style="margin-top:32px;display:flex;justify-content:flex-end;">
          <div style="text-align:center;width:220px;">
            <p style="font-size:12px;margin:0;">${u.jabatan},</p>
            <div style="height:70px;"></div>
            <p style="font-size:12px;margin:0;border-top:1px solid #333;padding-top:4px;">
              ${u.nama}
            </p>
          </div>
        </div>
      </div>
    `;
    printArea.classList.remove('hidden');
    setTimeout(() => { window.print(); }, 300);
    setTimeout(() => { printArea.classList.add('hidden'); }, 2000);
  }
};

/* ---------- BOOT ---------- */
document.addEventListener('DOMContentLoaded', () => App.init());
