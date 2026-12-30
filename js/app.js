/* ================= STATE ================= */
const state = {
  config: {},
  user: null,
  tab: 'profile',
  menus: [],
  masterOptions: null,
  teamData: [],
  scoresData: [],
  usersData: [],
  mastersData: [],
  periode: ''
};

/* ================= HELPERS ================= */
const $  = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g,
  c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

function toast(msg, ms = 1800) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._to); t._to = setTimeout(() => t.classList.remove('show'), ms);
}
function calcTotal(s) {
  const n = v => v === '' || v === null || v === undefined ? null : Number(v);
  const KP = n(s.KP), MJ = n(s.MJ), KS = n(s.KS), KM = n(s.KM), SK = n(s.SK), KD = n(s.KD);
  if ([KP,MJ,KS,KM,SK,KD].some(v => !v)) { s.Total = ''; s.K = ''; return; }
  const T = 15*KP + 20*MJ + 15*KS + 20*KM + 15*SK + 15*KD;
  s.Total = T;
  s.K = T>=330?'A' : T>=260?'B' : T>=200?'C' : T>=100?'D' : '';
}

/* ================= INIT ================= */
window.addEventListener('DOMContentLoaded', init);
async function init() {
  try {
    const cfg = await apiCall('getConfig');
    if (cfg.success) {
      state.config = cfg.data;
      $('#loginLogo').src    = cfg.data['Logo App'] || '';
      $('#loginTitle').textContent = cfg.data['Nama App'] || 'Rapor PKP';
      $('#loginDesc').textContent  = cfg.data['Deskripsi App'] || '';
      $('#headerLogo').src   = cfg.data['Logo App'] || '';
      $('#headerTitle').textContent = cfg.data['Nama App'] || 'Rapor PKP';
    }
    $('#copyright').textContent = `Copyright @ ${new Date().getFullYear()} : Rahadi S.`;

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }

    const saved = localStorage.getItem('pkp_user');
    if (saved) {
      state.user = JSON.parse(saved);
      await showMain();
    } else {
      showLogin();
    }
  } catch (e) {
    $('#loader').innerHTML =
      `<div class="text-center p-6"><p class="text-red-500 font-semibold">Gagal memuat aplikasi</p>
       <p class="text-xs text-slate-500 mt-1">${esc(e.message)}</p>
       <button onclick="location.reload()" class="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Coba Lagi</button></div>`;
  }
}

function showLogin() {
  $('#loader').classList.add('hidden');
  $('#loginView').classList.remove('hidden');
  $('#mainView').classList.add('hidden');
}

async function showMain() {
  $('#loader').classList.add('hidden');
  $('#loginView').classList.add('hidden');
  $('#mainView').classList.remove('hidden');
  $('#headerUser').textContent = state.user.nama + ' • ' + state.user.role;
  await loadMenus();
  renderTabBar();
  await switchTab('profile');
}

/* ================= LOGIN ================= */
$('#loginForm').addEventListener('submit', async e => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type=submit]');
  const err = $('#loginError');
  err.classList.add('hidden'); btn.disabled = true; btn.textContent = 'Memuat...';
  try {
    const u = $('#loginUsername').value.trim();
    const p = $('#loginPassword').value.trim();
    const res = await apiCall('login', { username: u, password: p });
    if (res.success) {
      state.user = res.user;
      localStorage.setItem('pkp_user', JSON.stringify(res.user));
      await showMain();
    } else {
      err.textContent = res.message || 'Login gagal';
      err.classList.remove('hidden');
    }
  } catch (ex) {
    err.textContent = 'Error: ' + ex.message;
    err.classList.remove('hidden');
  } finally {
    btn.disabled = false; btn.textContent = 'Masuk';
  }
});
$('#togglePwd').addEventListener('click', () => {
  const i = $('#loginPassword');
  const ic = $('#togglePwd i');
  i.type = i.type === 'password' ? 'text' : 'password';
  ic.className = i.type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
});

/* ================= MENUS ================= */
const MENU_MAP = {
  'Profile': { icon: 'fa-user',       key: 'profile' },
  'Tim'    : { icon: 'fa-users',      key: 'team'    },
  'Team'   : { icon: 'fa-users',      key: 'team'    },
  'Creat'  : { icon: 'fa-plus',       key: 'creat'   },
  'Create' : { icon: 'fa-plus',       key: 'creat'   },
  'SOP'    : { icon: 'fa-file-lines', key: 'sop'     },
  'Folder' : { icon: 'fa-folder',     key: 'folder'  },
  'User'   : { icon: 'fa-user-cog',   key: 'user'    },
  'Master' : { icon: 'fa-database',   key: 'master'  }
};

async function loadMenus() {
  const DEFAULT = [
    { name:'Profile', icon:'fa-user',       key:'profile' },
    { name:'Tim',     icon:'fa-users',      key:'team'    },
    { name:'Creat',   icon:'fa-plus',       key:'creat'   },
    { name:'SOP',     icon:'fa-file-lines', key:'sop'     },
    { name:'Folder',  icon:'fa-folder',     key:'folder'  }
  ];
  let menus = DEFAULT;

  try {
    const res = await apiCall('getMasterOptions');
    if (res.success) {
      state.masterOptions = res.data;
      if (res.data.menus && res.data.menus.length) {
        const dyn = res.data.menus.map(n => MENU_MAP[n] ? { name: n, ...MENU_MAP[n] } : null)
                                  .filter(Boolean);
        if (dyn.length) menus = dyn;
      }
    }
  } catch (_) {}

  if (state.user.role === 'Admin') {
    menus = menus.map(m => {
      if (m.key === 'sop')    return { name:'User',   icon:'fa-user-cog', key:'user'   };
      if (m.key === 'folder') return { name:'Master', icon:'fa-database', key:'master' };
      return m;
    });
  }
  state.menus = menus;
}

function renderTabBar() {
  const bar = $('#tabBar');
  bar.innerHTML = state.menus.map(m => `
    <button data-key="${m.key}" class="morph-tab ${state.tab === m.key ? 'active' : ''}">
      <i class="fas ${m.icon}"></i>
      <span class="label">${esc(m.name)}</span>
    </button>`).join('');

  bar.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', async () => {
      const key = btn.dataset.key;
      if (key === state.tab) return;
      await autosaveCurrent();
      await switchTab(key);
    });
  });
}

async function autosaveCurrent() {
  try {
    // Team: TIDAK autosave (user pakai tombol "Simpan" eksplisit)
    if (state.tab === 'user')   await saveUsersData();
    if (state.tab === 'master') await saveMastersData();
  } catch (e) { console.warn('autosave err', e); }
}

async function switchTab(key) {
  if (key === 'sop' || key === 'folder') {
    const url = key === 'sop' ? state.config['SOP'] : state.config['Folder'];
    if (url) window.open(url, '_blank');
    state.tab = 'profile';
    renderTabBar();
    await renderProfile();
    return;
  }
  state.tab = key;
  renderTabBar();

  const c = $('#content');
  c.innerHTML = `<div class="flex justify-center py-10">
    <div class="animate-spin rounded-full h-8 w-8 border-4 border-blue-200 border-t-blue-600"></div></div>`;

  try {
    if (key === 'profile') await renderProfile();
    else if (key === 'team')    await renderTeam();
    else if (key === 'creat')   await renderCreat();
    else if (key === 'user')    await renderUsers();
    else if (key === 'master')  await renderMasters();
  } catch (e) {
    c.innerHTML = `<div class="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 text-sm">
      <b>Gagal memuat</b><br>${esc(e.message)}</div>`;
  }
}

/* ================= PROFILE ================= */
async function renderProfile() {
  const u = state.user;
  $('#content').innerHTML = `
    <div class="bg-white rounded-xl shadow p-5 mb-4">
      <div class="flex items-center gap-4">
        <div class="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
          <i class="fas fa-user text-blue-600 text-3xl"></i>
        </div>
        <div class="flex-1 min-w-0">
          <h2 class="font-semibold text-slate-800 truncate">${esc(u.nama)}</h2>
          <p class="text-xs text-slate-500">${esc(u.role)} • ${esc(u.jenjang)} • ${esc(u.bidang)}</p>
        </div>
        <button id="logoutBtn" class="p-3 text-red-500 hover:bg-red-50 rounded-lg transition">
          <i class="fas fa-right-from-bracket text-xl"></i>
        </button>
      </div>
    </div>

    <div class="bg-white rounded-xl shadow p-5 space-y-3">
      <div><label class="text-[11px] uppercase tracking-wide text-slate-400">Jenjang</label>
           <p class="font-medium text-slate-800 text-sm">${esc(u.jenjang)}</p></div>
      <div><label class="text-[11px] uppercase tracking-wide text-slate-400">Bidang</label>
           <p class="font-medium text-slate-800 text-sm">${esc(u.bidang)}</p></div>
      <div><label class="text-[11px] uppercase tracking-wide text-slate-400">Nama</label>
           <input id="pNama" class="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg text-sm" value="${esc(u.nama)}"></div>
      <div><label class="text-[11px] uppercase tracking-wide text-slate-400">Tugas</label>
           <input id="pTugas" class="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg text-sm" value="${esc(u.tugas)}"></div>
      <div><label class="text-[11px] uppercase tracking-wide text-slate-400">Username</label>
           <input id="pUser" class="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg text-sm" value="${esc(u.username)}"></div>
      <div><label class="text-[11px] uppercase tracking-wide text-slate-400">Password</label>
           <input id="pPass" class="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg text-sm" value="${esc(u.password)}"></div>
      <button id="saveProf" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg mt-2 transition">Simpan Profil</button>
    </div>`;

  $('#logoutBtn').addEventListener('click', () => {
    if (!confirm('Yakin logout?')) return;
    localStorage.removeItem('pkp_user');
    state.user = null;
    showLogin();
  });

  $('#saveProf').addEventListener('click', async () => {
    const btn = $('#saveProf'); btn.disabled = true; btn.textContent = 'Menyimpan...';
    try {
      const all = await apiCall('getUsers');
      if (!all.success) throw new Error(all.message);
      const me = all.data.find(x => x.username === state.user.username &&
                                    x.password === state.user.password);
      if (!me) throw new Error('User tidak ditemukan');
      me.nama     = $('#pNama').value.trim();
      me.tugas    = $('#pTugas').value.trim();
      me.username = $('#pUser').value.trim();
      me.password = $('#pPass').value.trim();
      await apiCall('saveUser', { items: [me] });
      state.user.nama = me.nama; state.user.tugas = me.tugas;
      state.user.username = me.username; state.user.password = me.password;
      localStorage.setItem('pkp_user', JSON.stringify(state.user));
      $('#headerUser').textContent = state.user.nama + ' • ' + state.user.role;
      toast('Profil tersimpan');
    } catch (e) { toast('Gagal: ' + e.message); }
    finally { btn.disabled = false; btn.textContent = 'Simpan Profil'; }
  });
}

/* ================= TEAM ================= */
async function renderTeam() {
  const res = await apiCall('getTeam', {
    jenjang: state.user.jenjang, bidang: state.user.bidang, role: state.user.role
  });
  if (!res.success) throw new Error(res.message);
  // Simpan snapshot original untuk deteksi perubahan
  state.teamData = res.data.map(it => ({
    ...it,
    _origNama : it.nama,
    _origTugas: it.tugas
  }));
  drawTeamList();
}

function drawTeamList() {
  const opts = state.masterOptions || { names: [], tugas: [] };

  let html = `<datalist id="namaList">${(opts.names||[]).map(n =>
    `<option value="${esc(n)}">`).join('')}</datalist>`;
  html += `<datalist id="tugasList">${(opts.tugas||[]).map(t =>
    `<option value="${esc(t)}">`).join('')}</datalist>`;

  html += `<div class="space-y-3" id="teamList">`;

  if (!state.teamData.length) {
    html += `<p class="text-center text-slate-400 text-sm py-8">Belum ada anggota</p>`;
  }

  state.teamData.forEach((it, idx) => {
    html += `
      <div class="bg-white rounded-lg shadow-sm p-4" data-idx="${idx}">
        <div class="flex items-center justify-between mb-2">
          <input class="t-nama flex-1 font-semibold text-slate-800 text-sm
                        border-b border-transparent focus:border-blue-500 focus:outline-none"
                 list="namaList" value="${esc(it.nama||'')}" placeholder="Nama">
          <button class="t-del ml-2 text-red-500 p-2 hover:bg-red-50 rounded transition">
            <i class="fas fa-trash"></i></button>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <input class="t-tugas px-2 py-1.5 border border-slate-300 rounded-lg text-sm"
                 list="tugasList" value="${esc(it.tugas||'')}" placeholder="Tugas">
          <select class="t-status px-2 py-1.5 border border-slate-300 rounded-lg text-sm">
            <option value="Aktif"    ${it.status==='Aktif'?'selected':''}>Aktif</option>
            <option value="Nonaktif" ${it.status==='Nonaktif'?'selected':''}>Nonaktif</option>
          </select>
        </div>
      </div>`;
  });

  html += `<button id="addMember"
    class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg mt-2 font-semibold transition">
    <i class="fas fa-plus mr-2"></i>Tambah Anggota</button>`;
  html += `<button id="saveTeam"
    class="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg mt-2 font-semibold transition">
    <i class="fas fa-save mr-2"></i>Simpan Data Anggota</button>`;
  html += `</div>`;

  $('#content').innerHTML = html;

  /* --- Hapus baris --- */
  $$('#teamList .t-del').forEach((btn, idx) => {
    btn.addEventListener('click', async () => {
      const row = state.teamData[idx];
      if (!confirm('Hapus anggota ini?')) return;
      try {
        if (row._row) {
          await apiCall('deleteTeam', { row: row._row });
          const r = await apiCall('getTeam', {
            jenjang: state.user.jenjang, bidang: state.user.bidang, role: state.user.role
          });
          if (r.success) {
            state.teamData = r.data.map(it => ({
              ...it,
              _origNama : it.nama,
              _origTugas: it.tugas
            }));
          }
        } else {
          collectTeamData();
          state.teamData.splice(idx, 1);
        }
        drawTeamList();
        toast('Terhapus');
      } catch (e) { toast('Gagal: ' + e.message); }
    });
  });

  /* --- Tambah anggota (FIX: collect dulu) --- */
  $('#addMember').addEventListener('click', () => {
    collectTeamData();
    state.teamData.push({
      jenjang: state.user.jenjang,
      bidang : state.user.bidang,
      nama   : '',
      tugas  : '',
      status : 'Aktif',
      _new   : true,
      _origNama : '',
      _origTugas: ''
    });
    drawTeamList();
    const cards = $$('#teamList [data-idx]');
    const last = cards[cards.length - 1];
    if (last) last.querySelector('.t-nama').focus();
  });

  /* --- Tombol Simpan eksplisit --- */
  $('#saveTeam').addEventListener('click', async () => {
    const btn = $('#saveTeam');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Menyimpan...';
    try {
      const ok = await saveTeamData();
      if (ok) {
        drawTeamList();
        toast('Data anggota tersimpan');
      } else {
        toast('Tidak ada data untuk disimpan');
      }
    } catch (e) {
      toast('Gagal: ' + e.message);
    } finally {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-save mr-2"></i>Simpan Data Anggota';
    }
  });
}

function collectTeamData() {
  $$('#teamList [data-idx]').forEach(card => {
    const idx = Number(card.dataset.idx);
    if (!state.teamData[idx]) return;
    state.teamData[idx].nama   = card.querySelector('.t-nama').value.trim();
    state.teamData[idx].tugas  = card.querySelector('.t-tugas').value.trim();
    state.teamData[idx].status = card.querySelector('.t-status').value;
  });
}

async function saveTeamData() {
  collectTeamData();
  const items = state.teamData
    .filter(x => x.nama && x.tugas)
    .map(it => {
      const obj = {
        jenjang: it.jenjang,
        bidang : it.bidang,
        nama   : it.nama,
        tugas  : it.tugas,
        status : it.status
      };
      if (it._row) {
        obj._row = it._row;
        // Kirim _oldNama/_oldTugas HANYA jika berubah → memicu propagasi Data
        if (it._origNama  !== it.nama)  obj._oldNama  = it._origNama;
        if (it._origTugas !== it.tugas) obj._oldTugas = it._origTugas;
      } else {
        obj._new = true;
      }
      return obj;
    });

  if (!items.length) return false;

  for (const it of items) {
    if (it._new) {
      it.jenjang = state.user.jenjang;
      it.bidang  = state.user.bidang;
    }
  }

  await apiCall('saveTeam', { items });

  // Reload + refresh snapshot original
  const r = await apiCall('getTeam', {
    jenjang: state.user.jenjang, bidang: state.user.bidang, role: state.user.role
  });
  if (r.success) {
    state.teamData = r.data.map(it => ({
      ...it,
      _origNama : it.nama,
      _origTugas: it.tugas
    }));
  }
  return true;
}

/* ================= CREAT (SCORING) ================= */
async function renderCreat() {
  const opts = state.masterOptions || { periode: [] };
  const list = opts.periode || [];
  if (!state.periode && list.length) state.periode = list[0];

  $('#content').innerHTML = `
    <div class="bg-white rounded-xl shadow p-4 mb-4">
      <h2 class="font-bold text-slate-800 mb-3">Laporan ${esc(state.user.bidang)} ${esc(state.user.jenjang)}</h2>
      <label class="text-[11px] uppercase tracking-wide text-slate-400">Periode</label>
      <select id="periodeSel" class="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg text-sm">
        ${list.length
          ? list.map(p => `<option value="${esc(p)}" ${p===state.periode?'selected':''}>${esc(p)}</option>`).join('')
          : `<option value="">— Belum ada periode —</option>`}
      </select>
    </div>
    <div id="scoresBox" class="space-y-3"></div>
    <div class="flex gap-2 mt-4">
      <button id="resetBtn" class="flex-1 bg-slate-500 hover:bg-slate-600 text-white py-3 rounded-lg font-semibold transition">
        <i class="fas fa-rotate-left mr-1"></i>Reset</button>
      <button id="saveBtn" class="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition">
        <i class="fas fa-save mr-1"></i>Simpan</button>
    </div>`;

  $('#periodeSel').addEventListener('change', async e => {
    state.periode = e.target.value;
    await loadScores();
  });
  $('#resetBtn').addEventListener('click', () => {
    if (!confirm('Reset semua skor pada form?')) return;
    state.scoresData.forEach(s => {
      ['KP','MJ','KS','KM','SK','KD'].forEach(k => s[k] = '');
      s.Total = ''; s.K = '';
    });
    drawScores();
    toast('Form direset');
  });
  $('#saveBtn').addEventListener('click', async () => {
    const btn = $('#saveBtn'); btn.disabled = true; btn.textContent = 'Menyimpan...';
    try {
      collectScores();
      const res = await apiCall('saveScores', {
        periode: state.periode, penilai: state.user.nama, items: state.scoresData
      });
      if (!res.success) throw new Error(res.message);
      await loadScores();
      showPreview();
      toast('Skor tersimpan');
    } catch (e) { toast('Gagal: ' + e.message); }
    finally { btn.disabled = false; btn.innerHTML = '<i class="fas fa-save mr-1"></i>Simpan'; }
  });

  await loadScores();
}

async function loadScores() {
  const res = await apiCall('getScores', {
    jenjang: state.user.jenjang, bidang: state.user.bidang,
    role: state.user.role, periode: state.periode
  });
  if (!res.success) throw new Error(res.message);
  state.scoresData = res.data;
  drawScores();
}

function drawScores() {
  const box = $('#scoresBox');
  if (!state.scoresData.length) {
    box.innerHTML = `<div class="text-center text-slate-400 text-sm py-8 bg-white rounded-xl">
      Tidak ada anggota aktif</div>`;
    return;
  }
  const fields = ['KP','MJ','KS','KM','SK','KD'];
  box.innerHTML = state.scoresData.map((s, idx) => `
    <div class="bg-white rounded-xl shadow-sm p-3" data-sidx="${idx}">
      <div class="flex justify-between items-start mb-2">
        <div class="min-w-0">
          <p class="font-semibold text-slate-800 text-sm truncate">${esc(s.nama)}</p>
          <p class="text-[11px] text-slate-500">${esc(s.tugas)}</p>
        </div>
        <div class="text-right shrink-0 ml-2">
          <p class="text-[11px] text-slate-500">Total: <span class="font-bold text-blue-600 tot">${s.Total||'-'}</span></p>
          <p class="text-[11px] text-slate-500">Kriteria: <span class="font-bold text-blue-600 kri">${s.K||'-'}</span></p>
        </div>
      </div>
      <div class="grid grid-cols-6 gap-1">
        ${fields.map(f => `
          <div>
            <label class="text-[10px] text-slate-400 block text-center mb-0.5">${f}</label>
            <select class="score-sel" data-field="${f}">
              <option value=""></option>
              ${[1,2,3,4].map(v =>
                `<option value="${v}" ${Number(s[f])===v?'selected':''}>${v}</option>`).join('')}
            </select>
          </div>`).join('')}
      </div>
    </div>`).join('');

  box.querySelectorAll('.score-sel').forEach(sel => {
    sel.addEventListener('change', () => {
      const card = sel.closest('[data-sidx]');
      const idx = Number(card.dataset.sidx);
      const f = sel.dataset.field;
      state.scoresData[idx][f] = sel.value;
      calcTotal(state.scoresData[idx]);
      card.querySelector('.tot').textContent = state.scoresData[idx].Total || '-';
      card.querySelector('.kri').textContent = state.scoresData[idx].K || '-';
    });
  });
}

function collectScores() {
  $$('#scoresBox [data-sidx]').forEach(card => {
    const idx = Number(card.dataset.sidx);
    if (!state.scoresData[idx]) return;
    card.querySelectorAll('.score-sel').forEach(sel => {
      state.scoresData[idx][sel.dataset.field] = sel.value;
    });
    calcTotal(state.scoresData[idx]);
  });
}

function showPreview() {
  const data = state.scoresData.filter(s => s.Total !== '' && s.Total !== null);
  if (!data.length) { toast('Belum ada skor lengkap'); return; }
  const div = document.createElement('div');
  div.className = 'fixed inset-0 bg-black/50 z-[150] flex items-center justify-center p-4';
  div.innerHTML = `
    <div class="bg-white rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-5">
      <div class="flex justify-between items-center mb-3">
        <h3 class="font-bold text-slate-800">Preview Laporan</h3>
        <button class="text-slate-500 text-xl" id="pvClose"><i class="fas fa-times"></i></button>
      </div>
      <p class="text-xs text-slate-500 mb-3">Periode: <b>${esc(state.periode)}</b></p>
      <div class="tbl-scroll">
        <table class="w-full text-xs border-collapse">
          <thead><tr class="bg-slate-100">
            <th class="border p-2">No</th><th class="border p-2">Nama</th>
            <th class="border p-2">Tugas</th><th class="border p-2">Total</th>
            <th class="border p-2">K</th>
          </tr></thead>
          <tbody>
            ${data.map((s, i) => `<tr>
              <td class="border p-2 text-center">${i+1}</td>
              <td class="border p-2">${esc(s.nama)}</td>
              <td class="border p-2">${esc(s.tugas)}</td>
              <td class="border p-2 text-center font-semibold">${s.Total}</td>
              <td class="border p-2 text-center font-bold text-blue-600">${s.K}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>`;
  document.body.appendChild(div);
  div.querySelector('#pvClose').addEventListener('click', () => div.remove());
  div.addEventListener('click', e => { if (e.target === div) div.remove(); });
}

/* ================= USERS (Admin) ================= */
async function renderUsers() {
  const res = await apiCall('getUsers');
  if (!res.success) throw new Error(res.message);
  state.usersData = res.data;
  drawUsersList();
}

function drawUsersList() {
  let html = `<div class="space-y-3" id="usersList">`;
  state.usersData.forEach((u, idx) => {
    html += `
      <div class="bg-white rounded-lg shadow-sm p-4" data-uidx="${idx}">
        <div class="grid grid-cols-2 gap-2 text-sm">
          <input class="u-jenjang px-2 py-1.5 border border-slate-300 rounded-lg" placeholder="Jenjang" value="${esc(u.jenjang||'')}">
          <input class="u-bidang  px-2 py-1.5 border border-slate-300 rounded-lg" placeholder="Bidang"  value="${esc(u.bidang||'')}">
          <input class="u-nama    px-2 py-1.5 border border-slate-300 rounded-lg col-span-2" placeholder="Nama" value="${esc(u.nama||'')}">
          <input class="u-tugas   px-2 py-1.5 border border-slate-300 rounded-lg col-span-2" placeholder="Tugas" value="${esc(u.tugas||'')}">
          <input class="u-username px-2 py-1.5 border border-slate-300 rounded-lg" placeholder="Username" value="${esc(u.username||'')}">
          <input class="u-password px-2 py-1.5 border border-slate-300 rounded-lg" placeholder="Password" value="${esc(u.password||'')}">
          <select class="u-role px-2 py-1.5 border border-slate-300 rounded-lg col-span-2">
            ${['Admin','Kepsek','Kabid'].map(r =>
              `<option value="${r}" ${u.role===r?'selected':''}>${r}</option>`).join('')}
          </select>
        </div>
        <button class="u-del w-full mt-2 text-red-500 text-xs py-1.5 hover:bg-red-50 rounded transition">
          <i class="fas fa-trash mr-1"></i>Hapus</button>
      </div>`;
  });
  html += `<button id="addUser" class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg mt-2 font-semibold transition">
            <i class="fas fa-plus mr-2"></i>Tambah User</button></div>`;
  $('#content').innerHTML = html;

  $$('#usersList .u-del').forEach((btn, idx) => {
    btn.addEventListener('click', async () => {
      if (!confirm('Hapus user ini?')) return;
      const row = state.usersData[idx];
      if (row._row) await apiCall('deleteUser', { row: row._row });
      state.usersData.splice(idx, 1);
      drawUsersList();
      toast('Terhapus');
    });
  });
  $('#addUser').addEventListener('click', () => {
    collectUsersData();
    state.usersData.push({
      jenjang:'SMP', bidang:'', nama:'', tugas:'',
      username:'', password:'', role:'Kabid', _new:true
    });
    drawUsersList();
  });
}

function collectUsersData() {
  $$('#usersList [data-uidx]').forEach(card => {
    const idx = Number(card.dataset.uidx);
    if (!state.usersData[idx]) return;
    state.usersData[idx].jenjang  = card.querySelector('.u-jenjang').value.trim();
    state.usersData[idx].bidang   = card.querySelector('.u-bidang').value.trim();
    state.usersData[idx].nama     = card.querySelector('.u-nama').value.trim();
    state.usersData[idx].tugas    = card.querySelector('.u-tugas').value.trim();
    state.usersData[idx].username = card.querySelector('.u-username').value.trim();
    state.usersData[idx].password = card.querySelector('.u-password').value.trim();
    state.usersData[idx].role     = card.querySelector('.u-role').value;
  });
}

async function saveUsersData() {
  if (state.tab !== 'user') return;
  collectUsersData();
  const items = state.usersData.filter(u => u.username && u.password);
  if (!items.length) return;
  await apiCall('saveUser', { items });
  const r = await apiCall('getUsers');
  if (r.success) state.usersData = r.data;
}

/* ================= MASTER (Admin) ================= */
async function renderMasters() {
  const res = await apiCall('getMasters');
  if (!res.success) throw new Error(res.message);
  state.mastersData = res.data;
  drawMastersList();
}

function drawMastersList() {
  let html = `<div class="space-y-3" id="mastersList">`;
  state.mastersData.forEach((m, idx) => {
    html += `
      <div class="bg-white rounded-lg shadow-sm p-4" data-midx="${idx}">
        <div class="grid grid-cols-2 gap-2 text-sm">
          <input class="m-jenjang px-2 py-1.5 border border-slate-300 rounded-lg" placeholder="Jenjang" value="${esc(m.jenjang||'')}">
          <input class="m-bidang  px-2 py-1.5 border border-slate-300 rounded-lg" placeholder="Bidang"  value="${esc(m.bidang||'')}">
          <input class="m-nama    px-2 py-1.5 border border-slate-300 rounded-lg col-span-2" placeholder="Nama" value="${esc(m.nama||'')}">
          <input class="m-tugas   px-2 py-1.5 border border-slate-300 rounded-lg" placeholder="Tugas" value="${esc(m.tugas||'')}">
          <input class="m-periode px-2 py-1.5 border border-slate-300 rounded-lg" placeholder="Periode" value="${esc(m.periode||'')}">
          <input class="m-menu    px-2 py-1.5 border border-slate-300 rounded-lg col-span-2" placeholder="Menu" value="${esc(m.menu||'')}">
        </div>
        <button class="m-del w-full mt-2 text-red-500 text-xs py-1.5 hover:bg-red-50 rounded transition">
          <i class="fas fa-trash mr-1"></i>Hapus</button>
      </div>`;
  });
  html += `<button id="addMaster" class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg mt-2 font-semibold transition">
            <i class="fas fa-plus mr-2"></i>Tambah Master</button></div>`;
  $('#content').innerHTML = html;

  $$('#mastersList .m-del').forEach((btn, idx) => {
    btn.addEventListener('click', async () => {
      if (!confirm('Hapus baris master ini?')) return;
      const row = state.mastersData[idx];
      if (row._row) await apiCall('deleteMaster', { row: row._row });
      state.mastersData.splice(idx, 1);
      drawMastersList();
      toast('Terhapus');
    });
  });
  $('#addMaster').addEventListener('click', () => {
    collectMastersData();
    state.mastersData.push({
      jenjang:'', bidang:'', nama:'', tugas:'', periode:'', menu:'', _new:true
    });
    drawMastersList();
  });
}

function collectMastersData() {
  $$('#mastersList [data-midx]').forEach(card => {
    const idx = Number(card.dataset.midx);
    if (!state.mastersData[idx]) return;
    state.mastersData[idx].jenjang = card.querySelector('.m-jenjang').value.trim();
    state.mastersData[idx].bidang  = card.querySelector('.m-bidang').value.trim();
    state.mastersData[idx].nama    = card.querySelector('.m-nama').value.trim();
    state.mastersData[idx].tugas   = card.querySelector('.m-tugas').value.trim();
    state.mastersData[idx].periode = card.querySelector('.m-periode').value.trim();
    state.mastersData[idx].menu    = card.querySelector('.m-menu').value.trim();
  });
}

async function saveMastersData() {
  if (state.tab !== 'master') return;
  collectMastersData();
  const items = state.mastersData.filter(m => m.nama || m.periode || m.menu);
  if (!items.length) return;
  await apiCall('saveMaster', { items });
  const r = await apiCall('getMasters');
  if (r.success) state.mastersData = r.data;
}
