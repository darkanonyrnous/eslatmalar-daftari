// JWT tekshiruvchi middleware: Authorization: Bearer <token> ni o'qiydi,
// tokenni tasdiqlaydi va foydalanuvchi ma'lumotini req.user ga joylaydi.
const jwt = require('jsonwebtoken');

function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token yuborilmadi' });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET); // { id, role, iat, exp }
    next();
  } catch {
    return res.status(401).json({ error: "Token noto'g'ri yoki muddati tugagan" });
  }
}

module.exports = auth;
