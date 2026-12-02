// CONTROLLER qatlami: teglar uchun HTTP so'rov/javob.
const tagService = require('../services/tag.service');

async function list(req, res) {
  const tags = await tagService.getAll();
  res.json(tags);
}

async function getOne(req, res) {
  const tag = await tagService.getById(req.params.id);
  res.json(tag);
}

async function create(req, res) {
  const tag = await tagService.create(req.body);
  res.status(201).json(tag);
}

async function update(req, res) {
  const tag = await tagService.update(req.params.id, req.body);
  res.json(tag);
}

async function remove(req, res) {
  await tagService.remove(req.params.id);
  res.status(204).send();
}

module.exports = { list, getOne, create, update, remove };
