// Barcha resurs routerlarini bir joyga yig'adi.
// /api/auth — ochiq (register/login). /api/notes va /api/tags — JWT bilan himoyalangan.
const router = require('express').Router();
const auth = require('../middleware/auth');

router.use('/auth', require('./auth.routes'));
router.use('/notes', auth, require('./note.routes'));
router.use('/tags', auth, require('./tag.routes'));

module.exports = router;
