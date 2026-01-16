const BASE_URL = 'http://localhost:3000';

export async function login(email: string, password: string) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Login failed');
  return data;
}

export async function register(name: string, email: string, password: string) {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Register failed');
  return data;
}


export async function sendEmailsApi(payload: {
  subject: string;
  body: string;
}) {
  const res = await fetch(`${ BASE_URL}/send`, {
    method: 'POST',
    credentials: 'include', // 🔥 IMPORTANT (session auth)
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Failed to send emails');
  }

  return data;
}
