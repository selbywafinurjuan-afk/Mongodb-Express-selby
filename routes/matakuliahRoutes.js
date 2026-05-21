const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/matakuliahController');

router.get('/',            ctrl.index);
router.get('/create',      ctrl.createForm);
router.post('/',           ctrl.store);
router.get('/:id/edit',    ctrl.editForm);
router.put('/:id',         ctrl.update);
router.delete('/:id',      ctrl.destroy);

module.exports = router;
