const express = require('express');
const router = express.Router();

const FavoritoController = require('../Controllers/FavoritoController');

router.get('/:idusuario', FavoritoController.obtenerFavoritos);
router.post('/', FavoritoController.agregarFavorito);
router.delete('/:idfavorito', FavoritoController.eliminarFavorito);

module.exports = router;