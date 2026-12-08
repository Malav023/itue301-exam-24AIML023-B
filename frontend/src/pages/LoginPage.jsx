import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      if (isRegister) await api('/auth/register', { method: 'POST', body: form });
      const { customer, token } = await api('/auth/login', { method: 'POST', body: { email: form.email, password: form.password } });
      login(customer, token);
      navigate(customer.role === 'agent' ? '/agent' : '/my-parcels');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main>
      <h2>{isRegister ? 'Register' : 'Login'}</h2>
      <form onSubmit={onSubmit}>
        {isRegister && <input name="name" placeholder="Name" value={form.name} onChange={onChange} required />}
        {isRegister && <input name="phone" placeholder="Phone" value={form.phone} onChange={onChange} />}
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} required />
        <input name="password" type="password" placeholder="Password (min 6)" value={form.password} onChange={onChange} required />
        {error && <p className="error">{error}</p>}
        <button type="submit">{isRegister ? 'Register & Login' : 'Login'}</button>
      </form>
      <p>
        <button type="button" onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? 'Have an account? Login' : 'New here? Register'}
        </button>
      </p>
    </main>
  );
}
