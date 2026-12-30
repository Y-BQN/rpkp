const API_URL = 'https://script.google.com/macros/s/AKfycbwKJymPM_8h2LZEJsaBpFXVzCtYfg40An7bgAfrI7_l5M_YLebLZBvh47u_MF_B-9Ke/exec';

async function apiCall(action, payload = {}) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action, ...payload })
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}