// ROUTER qatlami: autentifikatsiya marshrutlari.
const router = require('express').Router();
const { z } = require('zod');
const controller = require('../controllers/auth.controller');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');

// Zod sxemalari — kiruvchi ma'lumotlarni tekshirish
const registerSchema = z.object({
  name: z.string().min(2, 'Ism kamida 2 ta belgidan iborat bo\'lsin'),
  email: z.string().email("Email noto'g'ri formatda"),
  password: z.string().min(6, 'Parol kamida 6 ta belgidan iborat bo\'lsin'),
});

const loginSchema = z.object({
  email: z.string().email("Email noto'g'ri formatda"),
  password: z.string().min(1, 'Parol majburiy'),
});

router.post('/register', validate(registerSchema), controller.register);
router.post('/login', validate(loginSchema), controller.login);
router.get('/profile', auth, controller.profile); // himoyalangan

module.exports = router;
