// ROUTER qatlami: teglar uchun URL va HTTP metodlari.
const router = require('express').Router();
const controller = require('../controllers/tag.controller');

router.get('/', controller.list);
router.get('/:id', controller.getOne);
router.post('/', controller.create);
router.patch('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
