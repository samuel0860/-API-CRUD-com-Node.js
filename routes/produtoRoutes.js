const express = require('express');

const router = express.Router();

const produtoController = require('../controllers/produtoController');
router.get('/', produtoController.index);
router.get('/:id', produtoController.show);
router.post('/', produtoController.store);
router.put('/:id', produtoController.update);
router.delete('/:id', produtoController.destroy);
module.exports = router;