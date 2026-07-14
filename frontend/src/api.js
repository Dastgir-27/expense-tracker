// In production, set VITE_API_URL to the backend's URL (e.g. https://your-api.onrender.com).
// In development it stays empty and the Vite proxy forwards /api to localhost:5000.
const API_ROOT = import.meta.env.VITE_API_URL || '';
const BASE_URL = `${API_ROOT}/api/expenses`;

async function handleResponse(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Something went wrong');
  }
  return data;
}

export function getExpenses() {
  return fetch(BASE_URL).then(handleResponse);
}

export function addExpense(expense) {
  return fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(expense),
  }).then(handleResponse);
}

export function deleteExpense(id) {
  return fetch(`${BASE_URL}/${id}`, { method: 'DELETE' }).then(handleResponse);
}
