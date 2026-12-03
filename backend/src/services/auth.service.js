// SERVICE qatlami: autentifikatsiya mantiqi — parolni bcrypt bilan xeshlash,
// JWT token yaratish va tekshirish. Prisma orqali User bilan ishlaydi.
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = require('../config/prisma');
const AppError = require('../utils/AppError');

// Foydalanuvchiga JWT token yaratadi (parol token ichiga joylanmaydi!)
function makeToken(user) {
  return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
}

// Tashqariga faqat xavfsiz maydonlarni qaytaramiz (parolsiz)
function publicUser(u) {
  return { id: u.id, name: u.name, email: u.email, role: u.role };
}

async function register({ name, email, password }) {
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) throw new AppError('Bu email band', 409);

  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { name, email, password: hashed } });

  return { user: publicUser(user), token: makeToken(user) };
}

async function login({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new AppError("Email yoki parol noto'g'ri", 401);

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new AppError("Email yoki parol noto'g'ri", 401);

  return { user: publicUser(user), token: makeToken(user) };
}

async function profile(userId) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new AppError('Foydalanuvchi topilmadi', 404);
  return publicUser(user);
}

module.exports = { register, login, profile };
