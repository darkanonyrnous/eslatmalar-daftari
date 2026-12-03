import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authApi } from '../api';

// Kirish sahifasi. Muvaffaqiyatli bo'lsa, token olinadi va onLogin orqali yuqoriga uzatiladi.
export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await authApi.login({ email, password });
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
        <h2>Kirish</h2>
        {error && <div className="error">{error}</div>}

        <label className="label">Email</label>
        <input
          className="input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="ali@example.com"
          required
        />

        <label className="label">Parol</label>
        <input
          className="input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••"
          required
        />

        <div className="form-actions">
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? 'Kirilmoqda…' : 'Kirish'}
          </button>
        </div>

        <p className="muted auth-switch">
          Hisobingiz yo'qmi? <Link to="/register">Ro'yxatdan o'ting</Link>
        </p>
      </form>
    </div>
  );
}
