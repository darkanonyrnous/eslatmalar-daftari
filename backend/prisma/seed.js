// Namuna ma'lumotlar: npm run db:seed
// Bitta namuna foydalanuvchi va uning eslatmalari/teglari.
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  // Avval eski ma'lumotlarni tozalaymiz
  await prisma.note.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.user.deleteMany();

  // Namuna foydalanuvchi — login: ali@example.com / parol: 123456
  const user = await prisma.user.create({
    data: {
      name: 'Ali',
      email: 'ali@example.com',
      password: await bcrypt.hash('123456', 10),
    },
  });

  // Teglar (foydalanuvchiga bog'langan)
  await prisma.tag.createMany({
    data: [
      { name: 'ish', userId: user.id },
      { name: "o'qish", userId: user.id },
      { name: 'shaxsiy', userId: user.id },
    ],
  });

  // Namuna eslatmalar — kerakli teglarga ulanadi
  await prisma.note.create({
    data: {
      title: 'Hisobotni yakunlash',
      body: 'Dushanba kuni rahbarga topshirish kerak.',
      userId: user.id,
      tags: { connect: [{ userId_name: { userId: user.id, name: 'ish' } }] },
    },
  });
  await prisma.note.create({
    data: {
      title: 'Prisma darsini takrorlash',
      body: "Munosabatlar va migratsiya mavzusini o'qib chiqish.",
      userId: user.id,
      tags: {
        connect: [
          { userId_name: { userId: user.id, name: "o'qish" } },
          { userId_name: { userId: user.id, name: 'ish' } },
        ],
      },
    },
  });
  await prisma.note.create({
    data: {
      title: "Onamga qo'ng'iroq qilish",
      body: 'Kechqurun telefon qilish.',
      userId: user.id,
      tags: { connect: [{ userId_name: { userId: user.id, name: 'shaxsiy' } }] },
    },
  });

  console.log('Namuna foydalanuvchi (ali@example.com / 123456), eslatmalar va teglar qo\'shildi');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
