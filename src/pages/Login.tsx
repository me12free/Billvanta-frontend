import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '../layouts/AuthLayout';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

export default function Login() {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) throw new Error('Login failed');
      const data = await res.json();
      localStorage.setItem('token', data.token);
      localStorage.setItem('username', username);
      setUser({ token: data.token, username });
      navigate('/dashboard');
    } catch {
      setError('Invalid credentials. Please try again.');
    }
  }

  return (
    <AuthLayout>
      <form className="space-y-6 flex flex-col items-center" onSubmit={handleSubmit} style={{background: 'rgba(255,255,255,0.02)', borderRadius: '1rem', boxShadow: '0 2px 16px 0 rgba(99,102,241,0.10)', padding: '2rem 1rem'}}>
        <h2 className="text-3xl font-extrabold text-center text-blue-700 mb-2">Login</h2>
        <Input
          label="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
          className=""
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          className=""
        />
        {error && <div className="text-red-500 text-sm text-center">{error}</div>}
        <Button type="submit" variant="primary" className="mt-2" style={{boxShadow: '0 2px 8px 0 rgba(99,102,241,0.15)'}}>
          Login
        </Button>
        <div className="text-center text-sm mt-4">
          Don't have an account?{' '}
          <button type="button" className="text-blue-600 underline font-semibold" onClick={() => navigate('/register')}>
            Register
          </button>
        </div>
      </form>
    </AuthLayout>
  );
}
