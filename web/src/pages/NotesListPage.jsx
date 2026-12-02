import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { notesApi, tagsApi } from '../api.js';

export default function NotesListPage() {
  const [notes, setNotes] = useState([]);
  const [tags, setTags] = useState([]);
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Eslatmalarni yuklash (teg va qidiruv bo'yicha)
  async function loadNotes() {
    setLoading(true);
    setError('');
    try {
      const data = await notesApi.list({ tag: activeTag, search });
      setNotes(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  // Teglar ro'yxatini bir marta yuklaymiz (filtr tugmalari uchun)
  async function loadTags() {
    try {
      setTags(await tagsApi.list());
    } catch {
      // teglar yuklanmasa ham ro'yxat ishlaydi
    }
  }

  useEffect(() => {
    loadTags();
  }, []);

  // Teg yoki qidiruv o'zgarsa — qayta yuklaymiz
  useEffect(() => {
    loadNotes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTag, search]);

  async function handleDelete(id) {
    if (!confirm("Eslatmani o'chirasizmi?")) return;
    await notesApi.remove(id);
    loadNotes();
    loadTags();
  }

  return (
    <div>
      <div className="toolbar">
        <input
          className="input"
          type="text"
          placeholder="🔍 Sarlavha yoki matn bo'yicha qidirish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="chips">
        <button
          className={`chip ${activeTag === '' ? 'chip-active' : ''}`}
          onClick={() => setActiveTag('')}
        >
          Hammasi
        </button>
        {tags.map((tag) => (
          <button
            key={tag.id}
            className={`chip ${activeTag === tag.name ? 'chip-active' : ''}`}
            onClick={() => setActiveTag(tag.name)}
          >
            #{tag.name}
          </button>
        ))}
      </div>

      {loading && <p className="muted">Yuklanmoqda...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && notes.length === 0 && <p className="muted">Eslatma topilmadi.</p>}

      <div className="list">
        {notes.map((note) => (
          <div key={note.id} className="card">
            <div className="card-body">
              <h3>{note.title}</h3>
              {note.body ? <p>{note.body}</p> : null}
              <div className="tags">
                {note.tags.map((t) => (
                  <span key={t.id} className="tag">
                    #{t.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="card-actions">
              <button className="btn btn-light" onClick={() => navigate(`/notes/${note.id}`)}>
                Tahrirlash
              </button>
              <button className="btn btn-danger" onClick={() => handleDelete(note.id)}>
                O'chirish
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
