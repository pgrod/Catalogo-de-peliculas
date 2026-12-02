const Usuario = require('../modelos/Usuario');

const obtenerUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuario.findAll({
            attributes: ['idusuario', 'nombre', 'correo', 'rol']
        });

        res.json(usuarios);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            mensaje: 'Error al obtener usuarios'
        });
    }
};

const agregarUsuario = async (req, res) => {
    try {
        const { nombre, correo, password, rol } = req.body;

        const usuario = await Usuario.create({
            nombre,
            correo,
            password,
            rol
        });

        res.json({
            mensaje: 'Usuario agregado correctamente',
            idusuario: usuario.idusuario
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            mensaje: 'Error al agregar usuario'
        });
    }
};

const actualizarUsuario = async (req, res) => {
    try {
        const { nombre, correo } = req.body;

        const resultado = await Usuario.update({
            nombre,
            correo
        }, {
            where: {
                idusuario: req.params.id
            }
        });

        if (resultado[0] === 0) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado o sin cambios'
            });
        }

        res.json({
            mensaje: 'Usuario actualizado correctamente'
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            mensaje: 'Error al actualizar usuario'
        });
    }
};

const eliminarUsuario = async (req, res) => {
    try {
        const resultado = await Usuario.destroy({
            where: {
                idusuario: req.params.id
            }
        });

        if (resultado === 0) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        res.json({
            mensaje: 'Usuario eliminado correctamente'
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            mensaje: 'Error al eliminar usuario'
        });
    }
};

const login = async (req, res) => {
    try {
        const { correo, password } = req.body;

        const usuario = await Usuario.findOne({
            where: {
                correo,
                password
            },
            attributes: ['idusuario', 'nombre', 'correo', 'rol']
        });

        if (!usuario) {
            return res.status(401).json({
                mensaje: 'Correo o contraseña incorrectos'
            });
        }

        res.json({
            mensaje: 'El inicio de sesion se realizo correctamente',
            usuario
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            mensaje: 'Error al iniciar sesion'
        });
    }
};

module.exports = {
    obtenerUsuarios,
    agregarUsuario,
    actualizarUsuario,
    eliminarUsuario,
    login
};