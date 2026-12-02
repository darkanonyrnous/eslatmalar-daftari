// Barcha resurs routerlarini bir joyga yig'adi: /api/notes, /api/tags
const router = require('express').Router();

router.use('/notes', require('./note.routes'));
router.use('/tags', require('./tag.routes'));

module.exports = router;
