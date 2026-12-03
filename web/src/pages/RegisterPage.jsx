import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authApi } from '../api';

// Ro'yxatdan o'tish sahifasi. Muvaffaqiyatli bo'lsa, darhol token olinadi (avtomatik kirish).
export default function RegisterPage({ onLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await authApi.register({ name, email, password });
      onLogin(data.token, data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-wrap">
      <form className="form auth-form" onSubmit={handleSubmit}>
        <h2>Ro'yxatdan o'tish</h2>
        {error && <div className="error">{error}</div>}

        <label className="label">Ism</label>
        <input
          className="input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ismingiz"
          required
        />

        <label className="label">Email</label>
        <input
          className="input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="siz@example.com"
          required
        />

        <label className="label">Parol</label>
        <input
          className="input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Kamida 6 ta belgi"
          required
        />

        <div className="form-actions">
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? 'Yaratilmoqda…' : "Ro'yxatdan o'tish"}
          </button>
        </div>

        <p className="muted auth-switch">
          Hisobingiz bormi? <Link to="/login">Kiring</Link>
        </p>
      </form>
    </div>
  );
}
