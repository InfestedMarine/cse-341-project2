const express = require('express');
const router = express.Router();
const watcherController = require('../controllers/watcherController');
const { isAuthenticated } = require('../validation/authenticate'); 

router.get('/', watcherController.getAll);
router.get('/:id', watcherController.getById);
router.post('/', isAuthenticated, watcherController.create);
router.put('/:id' , isAuthenticated, watcherController.update);
router.delete('/:id', isAuthenticated, watcherController.delete);

module.exports = router;
