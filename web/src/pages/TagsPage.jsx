import { useEffect, useState } from 'react';
import { tagsApi } from '../api.js';

export default function TagsPage() {
  const [tags, setTags] = useState([]);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      setTags(await tagsApi.list());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    setError('');
    if (!name.trim()) return;
    try {
      await tagsApi.create({ name: name.trim() });
      setName('');
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Tegni o'chirasizmi?")) return;
    await tagsApi.remove(id);
    load();
  }

  return (
    <div>
      <h2>Teglar</h2>

      <form className="toolbar" onSubmit={handleAdd}>
        <input
          className="input"
          type="text"
          placeholder="Yangi teg nomi"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Qo'shish
        </button>
      </form>

      {error && <p className="error">{error}</p>}
      {loading && <p className="muted">Yuklanmoqda...</p>}

      <div className="list">
        {tags.map((tag) => (
          <div key={tag.id} className="card">
            <div className="card-body">
              <h3>#{tag.name}</h3>
              <p className="muted">{tag._count.notes} ta eslatma</p>
            </div>
            <div className="card-actions">
              <button className="btn btn-danger" onClick={() => handleDelete(tag.id)}>
                O'chirish
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
