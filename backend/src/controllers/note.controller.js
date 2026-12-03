// CONTROLLER qatlami: so'rovni qabul qiladi, service ni chaqiradi va HTTP javob qaytaradi.
// req.user.id (auth middleware qo'ygan) har bir chaqiruvga uzatiladi — ma'lumot foydalanuvchiga bog'langan.
const noteService = require('../services/note.service');

async function list(req, res) {
  const notes = await noteService.getAll(req.user.id, req.query);
  res.json(notes);
}

async function getOne(req, res) {
  const note = await noteService.getById(req.user.id, req.params.id);
  res.json(note);
}

async function create(req, res) {
  const note = await noteService.create(req.user.id, req.body);
  res.status(201).json(note);
}

async function replace(req, res) {
  const note = await noteService.replace(req.user.id, req.params.id, req.body);
  res.json(note);
}

async function update(req, res) {
  const note = await noteService.update(req.user.id, req.params.id, req.body);
  res.json(note);
}

async function remove(req, res) {
  await noteService.remove(req.user.id, req.params.id);
  res.status(204).send();
}

module.exports = { list, getOne, create, replace, update, remove };
