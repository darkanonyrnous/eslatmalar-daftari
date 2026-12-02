import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { notesApi } from '../api.js';

// Bitta sahifa ham yangi eslatma qo'shish, ham mavjudini tahrirlash uchun ishlatiladi.
export default function NoteFormPage() {
  const { id } = useParams(); // id bo'lsa — tahrirlash
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tagsText, setTagsText] = useState(''); // vergul bilan ajratilgan teglar
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(isEdit);

  // Tahrirlashda mavjud ma'lumotni yuklaymiz
  useEffect(() => {
    if (!isEdit) return;
    (async () => {
      try {
        const note = await notesApi.get(id);
        setTitle(note.title);
        setBody(note.body || '');
        setTagsText(note.tags.map((t) => t.name).join(', '));
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [id, isEdit]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Sarlavha majburiy');
      return;
    }

    // "ish, o'qish" matnini teglar ro'yxatiga aylantiramiz
    const tags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const data = { title: title.trim(), body: body.trim(), tags };

    try {
      if (isEdit) {
        await notesApi.update(id, data);
      } else {
        await notesApi.create(data);
      }
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p className="muted">Yuklanmoqda...</p>;

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{isEdit ? 'Eslatmani tahrirlash' : 'Yangi eslatma'}</h2>

      {error && <p className="error">{error}</p>}

      <label className="label">Sarlavha</label>
      <input
        className="input"
        type="text"
        placeholder="Masalan: Hisobotni yakunlash"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <label className="label">Matn</label>
      <textarea
        className="input textarea"
        placeholder="Eslatma matni..."
        rows={4}
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <label className="label">Teglar (vergul bilan ajrating)</label>
      <input
        className="input"
        type="text"
        placeholder="ish, o'qish, shaxsiy"
        value={tagsText}
        onChange={(e) => setTagsText(e.target.value)}
      />

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          Saqlash
        </button>
        <button type="button" className="btn btn-light" onClick={() => navigate('/')}>
          Bekor qilish
        </button>
      </div>
    </form>
  );
}
