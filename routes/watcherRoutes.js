const express = require('express');
const router = express.Router();
const watcherController = require('../controllers/watcherController');

router.get('/', watcherController.getAll);
router.get('/:id', watcherController.getById);
router.post('/', watcherController.create);
router.put('/:id', watcherController.update);
router.delete('/:id', watcherController.delete);

module.exports = router;
