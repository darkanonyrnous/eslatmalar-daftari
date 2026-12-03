import { useState, useEffect } from 'react';
import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
import NotesListPage from './pages/NotesListPage.jsx';
import NoteFormPage from './pages/NoteFormPage.jsx';
import TagsPage from './pages/TagsPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import { tokenStore, authApi } from './api';

export default function App() {
  // Token bo'lsa — kirgan holat. Boshida localStorage'dan o'qiymiz.
  const [token, setToken] = useState(tokenStore.get());
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Kirgan foydalanuvchi ismini ko'rsatish uchun profilni olamiz.
  useEffect(() => {
    if (token) {
      authApi.profile().then(setUser).catch(() => {});
    }
  }, [token]);

  function handleLogin(newToken, newUser) {
    tokenStore.set(newToken);
    setToken(newToken);
    setUser(newUser);
    navigate('/');
  }

  function handleLogout() {
    tokenStore.clear();
    setToken(null);
    setUser(null);
    navigate('/login');
  }

  // Kirmagan bo'lsa — faqat login/registr sahifalari.
  if (!token) {
    return (
      <div className="app">
        <header className="header">
          <h1>📒 Eslatmalar daftari</h1>
        </header>
        <main className="main">
          <Routes>
            <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
            <Route path="/register" element={<RegisterPage onLogin={handleLogin} />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </main>
      </div>
    );
  }

  // Kirgan bo'lsa — asosiy interfeys.
  return (
    <div className="app">
      <header className="header">
        <div className="header-top">
          <h1>📒 Eslatmalar daftari</h1>
          <div className="user-box">
            {user && <span className="muted">{user.name}</span>}
            <button className="btn btn-light" onClick={handleLogout}>
              Chiqish
            </button>
          </div>
        </div>
        <nav className="nav">
          <NavLink to="/" end>
            Eslatmalar
          </NavLink>
          <NavLink to="/new">Yangi</NavLink>
          <NavLink to="/tags">Teglar</NavLink>
        </nav>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<NotesListPage />} />
          <Route path="/new" element={<NoteFormPage />} />
          <Route path="/notes/:id" element={<NoteFormPage />} />
          <Route path="/tags" element={<TagsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
