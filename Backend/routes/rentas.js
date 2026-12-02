const express = require('express');
const router = express.Router();

const RentaController = require('../Controllers/RentaController');

router.get('/:idusuario', RentaController.obtenerRentas);
router.post('/', RentaController.registrarRenta);
router.put('/:idrenta', RentaController.actualizarRenta);

module.exports = router;