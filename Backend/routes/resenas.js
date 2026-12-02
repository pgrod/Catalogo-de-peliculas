const express = require('express');
const router = express.Router();

const ResenaController = require('../Controllers/ResenaController');

router.get('/promedio/:idpelicula', ResenaController.obtenerPromedio);
router.get('/:idpelicula', ResenaController.obtenerResenas);
router.post('/', ResenaController.agregarResena);
router.put('/:id', ResenaController.actualizarResena);
router.delete('/:id', ResenaController.eliminarResena);

module.exports = router;