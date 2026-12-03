// Zod validatsiya middleware: so'rov tanasini sxema bo'yicha tekshiradi.
// Xato bo'lsa 400 va tushunarli xabar qaytaradi.
function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const first = result.error.issues[0];
      return res.status(400).json({ error: first ? first.message : "Ma'lumot noto'g'ri" });
    }
    req.body = result.data;
    next();
  };
}

module.exports = validate;
