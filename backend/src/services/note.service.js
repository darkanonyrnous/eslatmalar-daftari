// SERVICE qatlami: biznes mantiq va ma'lumotlar bazasi (Prisma) bilan ishlash.
// Har bir amal foydalanuvchiga bog'langan (userId) — har kim faqat o'z eslatmalarini ko'radi.
// Loyihaning o'ziga xos imkoniyati — teg bo'yicha filtrlash va matn bo'yicha qidirish — shu yerda.
const prisma = require('../config/prisma');
const AppError = require('../utils/AppError');

// Har doim teglarni ham qaytaramiz
const withTags = { tags: { select: { id: true, name: true } } };

// Kelgan teg nomlarini Prisma `connectOrCreate` ko'rinishiga aylantiradi (foydalanuvchiga bog'lab).
// Mavjud teg ulanadi, bo'lmasa yangisi yaratiladi. Bo'sh/takror nomlar tashlab yuboriladi.
function tagsConnect(names, userId) {
  if (!Array.isArray(names)) return undefined;
  const clean = [...new Set(names.map((n) => String(n).trim()).filter(Boolean))];
  return clean.map((name) => ({
    where: { userId_name: { userId, name } },
    create: { name, userId },
  }));
}

// Ro'yxat: ?tag=ish (teg filtri) va ?search=matn (sarlavha yoki matnda qidirish)
async function getAll(userId, { tag, search } = {}) {
  const where = { userId };

  if (tag) {
    where.tags = { some: { name: tag } };
  }
  if (search) {
    where.OR = [
      { title: { contains: search } },
      { body: { contains: search } },
    ];
  }

  return prisma.note.findMany({
    where,
    include: withTags,
    orderBy: { createdAt: 'desc' },
  });
}

async function getById(userId, id) {
  const note = await prisma.note.findFirst({
    where: { id: Number(id), userId },
    include: withTags,
  });
  if (!note) throw new AppError('Eslatma topilmadi', 404);
  return note;
}

async function create(userId, data) {
  const { title, body, tags } = data;
  return prisma.note.create({
    data: {
      title,
      body,
      userId,
      tags: tags ? { connectOrCreate: tagsConnect(tags, userId) } : undefined,
    },
    include: withTags,
  });
}

// PUT: to'liq almashtirish — teglar ham to'liq qayta o'rnatiladi (set).
async function replace(userId, id, data) {
  const note = await getById(userId, id); // yo'q bo'lsa 404
  const { title, body, tags } = data;
  return prisma.note.update({
    where: { id: note.id },
    data: {
      title,
      body: body ?? '',
      tags: { set: [], connectOrCreate: tagsConnect(tags, userId) || [] },
    },
    include: withTags,
  });
}

// PATCH: faqat yuborilgan maydonlar yangilanadi.
async function update(userId, id, data) {
  const note = await getById(userId, id);
  const { title, body, tags } = data;
  return prisma.note.update({
    where: { id: note.id },
    data: {
      ...(title !== undefined && { title }),
      ...(body !== undefined && { body }),
      ...(tags !== undefined && { tags: { set: [], connectOrCreate: tagsConnect(tags, userId) } }),
    },
    include: withTags,
  });
}

async function remove(userId, id) {
  const note = await getById(userId, id);
  await prisma.note.delete({ where: { id: note.id } });
}

module.exports = { getAll, getById, create, replace, update, remove };
