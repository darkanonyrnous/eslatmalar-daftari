import { Routes, Route, NavLink } from 'react-router-dom';
import NotesListPage from './pages/NotesListPage.jsx';
import NoteFormPage from './pages/NoteFormPage.jsx';
import TagsPage from './pages/TagsPage.jsx';

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>📒 Eslatmalar daftari</h1>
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
        </Routes>
      </main>
    </div>
  );
}
