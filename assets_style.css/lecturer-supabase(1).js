// BUK QRAttend — Supabase Configuration
const SUPABASE_URL = 'https://giiipmlfyexwpxlgsbap.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdpaWlwbWxmeWV4d3B4bGdzYmFwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI3MjAzNzYsImV4cCI6MjA5ODI5NjM3Nn0.fP9BxyEjIDXZY6dnO2T7PcZ1Vq7EICP72Orge57XZ2E';

const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function generateEmail(identifier, role) {
  const clean = identifier.trim().toLowerCase().replace(/\s+/g, '').replace(/\//g, '_');
  return `${role}_${clean}@bukqrattend.internal`;
}

function getCurrentUser(role) {
  const data = localStorage.getItem(`bukqrattend_${role}`);
  return data ? JSON.parse(data) : null;
}

function saveUserSession(role, userData) {
  localStorage.setItem(`bukqrattend_${role}`, JSON.stringify(userData));
}

function clearUserSession(role) {
  localStorage.removeItem(`bukqrattend_${role}`);
}

function requireAuth(role, redirectTo) {
  const user = getCurrentUser(role);
  if (!user) window.location.href = redirectTo;
  return user;
}

function showToast(message, type = 'success') {
  const existing = document.querySelector('.buk-toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = `buk-toast buk-toast--${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('buk-toast--visible'), 10);
  setTimeout(() => {
    toast.classList.remove('buk-toast--visible');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-GB', {
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
  });
}

function formatTime(timeStr) {
  if (!timeStr) return '—';
  const [h, m] = timeStr.split(':');
  const hour = parseInt(h);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  return `${hour % 12 || 12}:${m} ${ampm}`;
}

function generateQRToken() {
  return crypto.randomUUID().replace(/-/g, '').toUpperCase();
}
