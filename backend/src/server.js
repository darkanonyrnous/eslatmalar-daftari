// Kirish nuqtasi: serverni ishga tushiradi va to'g'ri to'xtatadi.
require('dotenv/config');
const app = require('./app');
const prisma = require('./config/prisma');

const PORT = process.env.PORT || 3000;

// 0.0.0.0 — telefon (Expo Go) ham bir xil Wi-Fi orqali ulanishi uchun
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`Eslatmalar daftari API: http://localhost:${PORT}`);
});

async function shutdown() {
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
