// SERVICE qatlami: biznes mantiq va ma'lumotlar bazasi (Prisma) bilan ishlash.
// Bu yerda req/res yo'q — shuning uchun xizmatni boshqa joydan ham chaqirish mumkin.
// Loyihaning o'ziga xos imkoniyati — teg bo'yicha filtrlash va matn bo'yicha qidirish — shu yerda yoziladi.
const prisma = require('../config/prisma');
const AppError = require('../utils/AppError');

// Har doim teglarni ham qaytaramiz
const withTags = { tags: { select: { id: true, name: true } } };

// Kelgan teg nomlari ro'yxatini Prisma `connectOrCreate` ko'rinishiga aylantiradi:
// mavjud teg ulanadi, bo'lmasa yangisi yaratiladi. Bo'sh/takror nomlar tashlab yuboriladi.
function tagsConnect(names) {
  if (!Array.isArray(names)) return undefined;
  const clean = [...new Set(names.map((n) => String(n).trim()).filter(Boolean))];
  return clean.map((name) => ({
    where: { name },
    create: { name },
  }));
}

// Ro'yxat: ?tag=ish (teg bo'yicha filtr) va ?search=matn (sarlavha yoki matnda qidirish)
async function getAll({ tag, search } = {}) {
  const where = {};

  // Teg bo'yicha filtr: shu nomli teg biriktirilgan eslatmalar
  if (tag) {
    where.tags = { some: { name: tag } };
  }

  // Matn bo'yicha qidirish: sarlavha YOKI matn ichida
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

async function getById(id) {
  const note = await prisma.note.findUnique({
    where: { id: Number(id) },
    include: withTags,
  });
  if (!note) throw new AppError('Eslatma topilmadi', 404);
  return note;
}

async function create(data) {
  const { title, body, tags } = data;
  return prisma.note.create({
    data: {
      title,
      body,
      tags: tags ? { connectOrCreate: tagsConnect(tags) } : undefined,
    },
    include: withTags,
  });
}

// PUT: to'liq almashtirish — teglar ham to'liq qayta o'rnatiladi (set).
async function replace(id, data) {
  const note = await getById(id); // yo'q bo'lsa 404
  const { title, body, tags } = data;
  return prisma.note.update({
    where: { id: note.id },
    data: {
      title,
      body: body ?? '',
      tags: { set: [], connectOrCreate: tagsConnect(tags) || [] },
    },
    include: withTags,
  });
}

// PATCH: faqat yuborilgan maydonlar yangilanadi.
async function update(id, data) {
  const note = await getById(id);
  const { title, body, tags } = data;
  return prisma.note.update({
    where: { id: note.id },
    data: {
      ...(title !== undefined && { title }),
      ...(body !== undefined && { body }),
      // Teglar yuborilsa — to'liq qayta o'rnatiladi
      ...(tags !== undefined && { tags: { set: [], connectOrCreate: tagsConnect(tags) } }),
    },
    include: withTags,
  });
}

async function remove(id) {
  const note = await getById(id);
  await prisma.note.delete({ where: { id: note.id } });
}

module.exports = { getAll, getById, create, replace, update, remove };
