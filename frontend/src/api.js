const BASE = import.meta.env.VITE_API_URL;

// Throws Error with .status on non-2xx; network failures throw without .status.
export async function api(path, { token, method = 'GET', body } = {}) {
  const res = await fetch(BASE + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.errors?.join(', ') || data.message || 'Request failed'), { status: res.status });
  return data;
}
