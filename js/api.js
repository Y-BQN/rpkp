/* ============ KONFIGURASI ============ */
const API_URL = 'https://script.google.com/macros/s/AKfycbwKJymPM_8h2LZEJsaBpFXVzCtYfg40An7bgAfrI7_l5M_YLebLZBvh47u_MF_B-9Ke/exec';

const Api = {
  async get(action, params) {
    params = params || {};
    const qs = new URLSearchParams(Object.assign({ action: action }, params)).toString();
    const res = await fetch(API_URL + '?' + qs, { method: 'GET' });
    return res.json();
  },

  async post(action, data) {
    data = data || {};
    const res = await fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify(Object.assign({ action: action }, data)),
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }
    });
    return res.json();
  },

  /* ---- Endpoint shortcuts ---- */
  config:        function ()                { return Api.get('config'); },
  login:         function (u, p)            { return Api.post('login', { username: u, password: p }); },
  getAnggota:    function (bidang, peran)   { return Api.get('getAnggota', { bidang: bidang || '', peran: peran || '' }); },
  saveAnggota:   function (data)            { return Api.post('saveAnggota', { data: data }); },
  deleteAnggota: function (relasiId)        { return Api.post('deleteAnggota', { relasiId: relasiId }); },
  getReport:     function (bidang, periode) { return Api.get('getReport', { bidang: bidang || '', periode: periode || '' }); },
  saveReport:    function (data)            { return Api.post('saveReport', { data: data }); },
  updateUser:    function (data)            { return Api.post('updateUser', { data: data }); }
};
