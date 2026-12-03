// SERVICE qatlami: teglar uchun biznes mantiq. Har bir teg foydalanuvchiga bog'langan.
const prisma = require('../config/prisma');
const AppError = require('../utils/AppError');

// Teg uchun unga biriktirilgan eslatmalar sonini ham qaytaramiz
const withCount = { _count: { select: { notes: true } } };

async function getAll(userId) {
  return prisma.tag.findMany({
    where: { userId },
    include: withCount,
    orderBy: { name: 'asc' },
  });
}

async function getById(userId, id) {
  const tag = await prisma.tag.findFirst({
    where: { id: Number(id), userId },
    include: withCount,
  });
  if (!tag) throw new AppError('Teg topilmadi', 404);
  return tag;
}

async function create(userId, data) {
  const name = String(data.name || '').trim();
  if (!name) throw new AppError('Teg nomi majburiy', 400);
  return prisma.tag.create({ data: { name, userId } });
}

async function update(userId, id, data) {
  const tag = await getById(userId, id);
  const name = String(data.name || '').trim();
  if (!name) throw new AppError('Teg nomi majburiy', 400);
  return prisma.tag.update({ where: { id: tag.id }, data: { name } });
}

async function remove(userId, id) {
  const tag = await getById(userId, id);
  await prisma.tag.delete({ where: { id: tag.id } });
}

module.exports = { getAll, getById, create, update, remove };
