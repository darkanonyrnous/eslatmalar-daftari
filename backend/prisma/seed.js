// Namuna ma'lumotlar: npm run db:seed
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  // Avval eski ma'lumotlarni tozalaymiz
  await prisma.note.deleteMany();
  await prisma.tag.deleteMany();

  // Teglar (ish, o'qish, shaxsiy)
  await prisma.tag.createMany({
    data: [{ name: 'ish' }, { name: "o'qish" }, { name: 'shaxsiy' }],
  });

  // Namuna eslatmalar — har biri kerakli teglarga ulanadi
  await prisma.note.create({
    data: {
      title: 'Hisobotni yakunlash',
      body: 'Dushanba kuni rahbarga topshirish kerak.',
      tags: { connect: [{ name: 'ish' }] },
    },
  });

  await prisma.note.create({
    data: {
      title: 'Prisma darsini takrorlash',
      body: 'Munosabatlar va migratsiya mavzusini o\'qib chiqish.',
      tags: { connect: [{ name: "o'qish" }, { name: 'ish' }] },
    },
  });

  await prisma.note.create({
    data: {
      title: 'Onamga qo\'ng\'iroq qilish',
      body: 'Kechqurun telefon qilish.',
      tags: { connect: [{ name: 'shaxsiy' }] },
    },
  });

  console.log('Namuna eslatmalar va teglar qo\'shildi');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
