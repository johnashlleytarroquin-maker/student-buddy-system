const API_BASE = '/api';
let token = localStorage.getItem('token');
let userRole = localStorage.getItem('role');

async function apiCall(endpoint, options = {}) {
  if (token) {
    options.headers = { 
      ...options.headers, 
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  }
  const res = await fetch(`${API_BASE}${endpoint}`, options);
  if (!res.ok) throw new Error((await res.json()).error);
  return res.json();
}

function logout() {
  localStorage.clear();
  window.location.href = 'login.html';
}

function checkAuth() {
  if (!token || !userRole) window.location.href = 'login.html';
  document.body.style.display = 'block';
}
