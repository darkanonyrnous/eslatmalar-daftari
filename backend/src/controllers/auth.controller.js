// CONTROLLER qatlami: autentifikatsiya HTTP so'rov/javoblari.
const authService = require('../services/auth.service');

async function register(req, res) {
  const result = await authService.register(req.body);
  res.status(201).json(result); // { user, token }
}

async function login(req, res) {
  const result = await authService.login(req.body);
  res.json(result); // { user, token }
}

async function profile(req, res) {
  const user = await authService.profile(req.user.id);
  res.json(user);
}

module.exports = { register, login, profile };
