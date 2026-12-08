const express = require('express');
const router = express.Router();

const PeliculaController = require('../Controllers/PeliculaController');

router.get('/', PeliculaController.obtenerPeliculas);
router.get('/buscar', PeliculaController.buscarPeliculas);
router.post('/', PeliculaController.guardarPelicula);

module.exports = router;