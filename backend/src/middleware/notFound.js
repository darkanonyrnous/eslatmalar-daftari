// Hech bir marshrut mos kelmasa: 404 (JSON formatida).
function notFound(req, res) {
  res.status(404).json({ error: `Yo'l topilmadi: ${req.method} ${req.originalUrl}` });
}

module.exports = notFound;
