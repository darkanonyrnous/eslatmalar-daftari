// SERVICE qatlami: teglar uchun biznes mantiq va ma'lumotlar bazasi bilan ishlash.
const prisma = require('../config/prisma');
const AppError = require('../utils/AppError');

// Har bir teg uchun unga biriktirilgan eslatmalar sonini ham qaytaramiz
const withCount = { _count: { select: { notes: true } } };

async function getAll() {
  return prisma.tag.findMany({
    include: withCount,
    orderBy: { name: 'asc' },
  });
}

async function getById(id) {
  const tag = await prisma.tag.findUnique({
    where: { id: Number(id) },
    include: withCount,
  });
  if (!tag) throw new AppError('Teg topilmadi', 404);
  return tag;
}

async function create(data) {
  const name = String(data.name || '').trim();
  if (!name) throw new AppError('Teg nomi majburiy', 400);
  return prisma.tag.create({ data: { name } });
}

async function update(id, data) {
  const tag = await getById(id);
  const name = String(data.name || '').trim();
  if (!name) throw new AppError('Teg nomi majburiy', 400);
  return prisma.tag.update({ where: { id: tag.id }, data: { name } });
}

async function remove(id) {
  const tag = await getById(id);
  await prisma.tag.delete({ where: { id: tag.id } });
}

module.exports = { getAll, getById, create, update, remove };
