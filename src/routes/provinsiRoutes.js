const express = require('express');
const router = express.Router();
const controller = require('../controllers/provinsiController');

router.get('/', controller.getAllProvinsi);
router.get('/:id', controller.getProvinsiById);
router.post('/', controller.createProvinsi);
router.put('/:id', controller.updateProvinsi);
router.delete('/:id', controller.deleteProvinsi);

module.exports = router;