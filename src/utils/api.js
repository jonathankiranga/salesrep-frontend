import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://school.goldleaflabs.co.ke',
  timeout: 60000,
});

api.interceptors.request.use(config => {
  const token = sessionStorage.getItem('rep_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export async function requestOtp(phone, email) {
  const { data } = await api.post('/api/sales-rep/request-otp', { phone, email });
  return data;
}

export async function verifyOtp(session_id, code) {
  const { data } = await api.post('/api/sales-rep/verify-otp', { session_id, code });
  return data;
}

export async function getProfile() {
  const { data } = await api.get('/api/sales-rep/profile');
  return data;
}

export async function getCommissionSummary(term, year) {
  const { data } = await api.get('/api/sales-rep/commission', { params: { term, year } });
  return data;
}

export async function getMyPayments() {
  const { data } = await api.get('/api/sales-rep/payments');
  return data;
}

export async function requestPayment(body) {
  const { data } = await api.post('/api/sales-rep/payments', body, { timeout: 30000 });
  return data;
}

export async function getWallet() {
  const { data } = await api.get('/api/sales-rep/wallet');
  return data;
}

export async function requestWithdrawal(body, idempotencyKey) {
  if (!idempotencyKey) throw new Error('A withdrawal idempotency key is required.');
  const { data } = await api.post('/api/sales-rep/wallet/withdraw', body, {
    timeout: 60000,
    headers: { 'Idempotency-Key': idempotencyKey }
  });
  return data;
}

export default api;
