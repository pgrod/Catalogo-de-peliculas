const express = require('express');
const router = express.Router();

const UsuarioController = require('../Controllers/UsuarioController');

router.get('/usuarios', UsuarioController.obtenerUsuarios);
router.post('/usuarios', UsuarioController.agregarUsuario);
router.put('/usuarios/:id', UsuarioController.actualizarUsuario);
router.delete('/usuarios/:id', UsuarioController.eliminarUsuario);

router.post('/login', UsuarioController.login);

module.exports = router;