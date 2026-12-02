const express = require('express');
const router = express.Router();

const CarritoController = require('../Controllers/CarritoController');

router.get('/:idusuario', CarritoController.obtenerCarrito);
router.post('/', CarritoController.agregarCarrito);
router.delete('/vaciar/:idusuario', CarritoController.vaciarCarrito);
router.delete('/:idcarrito', CarritoController.eliminarCarrito);

module.exports = router;