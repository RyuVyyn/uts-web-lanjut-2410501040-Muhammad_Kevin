const express = require('express');
const router = express.Router();
const resepController = require('../controllers/resepController');
const validasiResep = require('../middlewares/validasiResep');

// GET all recipes dengan pagination & filter
router.get('/resepUMKM', resepController.getAllResep);

// GET single recipe by ID
router.get('/resepUMKM/:id', resepController.getResepById);

// POST create new recipe (with validation middleware)
router.post('/resepUMKM', validasiResep, resepController.createResep);

// PUT update recipe
router.put('/resepUMKM/:id', resepController.updateResep);

// DELETE recipe
router.delete('/resepUMKM/:id', resepController.deleteResep);

module.exports = router;
