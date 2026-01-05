export const api = {
  get: async (url: string) => {
    const token = JSON.parse(localStorage.getItem('auth') || '{}').token;
    const res = await fetch(`/api${url}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) throw new Error('API error');
    return await res.json();
  },
  post: async (url: string, body: any) => {
    const token = JSON.parse(localStorage.getItem('auth') || '{}').token;
    const res = await fetch(`/api${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error('API error');
    return await res.json();
  },
  put: async (url: string, body: any) => {
    const token = JSON.parse(localStorage.getItem('auth') || '{}').token;
    const res = await fetch(`/api${url}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error('API error');
    return await res.json();
  },
  delete: async (url: string) => {
    const token = JSON.parse(localStorage.getItem('auth') || '{}').token;
    const res = await fetch(`/api${url}`, {
      method: 'DELETE',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) throw new Error('API error');
    return await res.json();
  },
};
