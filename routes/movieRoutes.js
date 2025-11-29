const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movieController");
const { isAuthenticated } = require('../validation/authenticate'); 

router.get("/", movieController.getAll);
router.get("/:id", isAuthenticated, movieController.getById);
router.post("/", isAuthenticated, movieController.create);
router.put("/:id", isAuthenticated, movieController.update);
router.delete("/:id", isAuthenticated, movieController.delete);

module.exports = router;