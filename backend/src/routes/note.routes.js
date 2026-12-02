// ROUTER qatlami: URL va HTTP metodini controller ga bog'laydi.
const router = require('express').Router();
const controller = require('../controllers/note.controller');

router.get('/', controller.list); // ?tag=ish&search=matn
router.get('/:id', controller.getOne);
router.post('/', controller.create);
router.put('/:id', controller.replace);
router.patch('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
