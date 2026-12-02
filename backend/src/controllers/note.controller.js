// CONTROLLER qatlami: so'rovni qabul qiladi, service ni chaqiradi va HTTP javob qaytaradi.
// Express 5 da async handler xatolari avtomatik errorHandler ga uzatiladi (try/catch kerak emas).
const noteService = require('../services/note.service');

async function list(req, res) {
  const notes = await noteService.getAll(req.query);
  res.json(notes);
}

async function getOne(req, res) {
  const note = await noteService.getById(req.params.id);
  res.json(note);
}

async function create(req, res) {
  const note = await noteService.create(req.body);
  res.status(201).json(note);
}

// PUT — to'liq almashtirish
async function replace(req, res) {
  const note = await noteService.replace(req.params.id, req.body);
  res.json(note);
}

// PATCH — qisman yangilash
async function update(req, res) {
  const note = await noteService.update(req.params.id, req.body);
  res.json(note);
}

async function remove(req, res) {
  await noteService.remove(req.params.id);
  res.status(204).send();
}

module.exports = { list, getOne, create, replace, update, remove };
