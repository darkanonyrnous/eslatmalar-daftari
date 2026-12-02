// Express ilovasi: middleware lar, marshrutlar va xatolarni qayta ishlash.
const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Web va mobil ilova boshqa manzildan (origin) so'rov yuboradi — CORS ruxsat beradi.
app.use(cors());
app.use(express.json());

// Oddiy so'rov loggeri
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api', routes);

// Tartib muhim: avval 404, eng oxirida xatolik middleware
app.use(notFound);
app.use(errorHandler);

module.exports = app;
