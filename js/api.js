const API_URL = 'https://script.google.com/macros/s/AKfycbwKJymPM_8h2LZEJsaBpFXVzCtYfg40An7bgAfrI7_l5M_YLebLZBvh47u_MF_B-9Ke/exec';

async function apiCall(action, payload = {}) {
  let res;
  try {
    res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(Object.assign({ action }, payload)),
      redirect: 'follow'
    });
  } catch (e) {
    throw new Error('Tidak dapat terhubung ke server');
  }
  const text = await res.text();
  let data;
  try { data = JSON.parse(text); }
  catch (_) { throw new Error('Respons server tidak valid'); }
  if (!data.ok) throw new Error(data.error || 'Terjadi kesalahan');
  return data;
}