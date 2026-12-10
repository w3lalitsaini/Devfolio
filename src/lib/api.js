const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const errorMessage = (data, fallback) => {
  if (typeof data?.error === 'string') return data.error;
  if (typeof data?.error?.message === 'string') return data.error.message;
  if (typeof data?.message === 'string') return data.message;
  return fallback;
};

export async function api(path, options = {}) {
  const response = await fetch(`${API_URL}/api${path}`, {
    ...options,
    credentials: 'include',
    headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...options.headers },
  });
  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(errorMessage(data, 'The request could not be completed.'));
  return data;
}

export async function uploadFile(path, file) {
  const response = await fetch(`${API_URL}/api${path}`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': file.type }, body: file });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(errorMessage(data, 'The image could not be uploaded.'));
  return data;
}
