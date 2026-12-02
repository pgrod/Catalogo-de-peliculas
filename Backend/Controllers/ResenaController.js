const Resena = require('../modelos/Resena');
const sequelize = require('../conexion/db');

const obtenerResenas = async (req, res) => {
    try {
        const resenas = await Resena.findAll({
            where: {
                idpelicula: req.params.idpelicula
            }
        });

        res.json(resenas);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            mensaje: 'Error al obtener resenas'
        });
    }
};

const agregarResena = async (req, res) => {
    try {
        const { idusuario, idpelicula, comentario, calificacion, fecha } = req.body;

        if (!Number.isInteger(calificacion) || calificacion < 1 || calificacion > 5) {
            return res.status(400).json({
                mensaje: 'La calificacion debe ser entre 1 y 5'
            });
        }

        const resena = await Resena.create({
            idusuario,
            idpelicula,
            comentario,
            calificacion,
            fecha
        });

        res.json({
            mensaje: 'Resena agregada correctamente',
            idresena: resena.idresena
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            mensaje: 'Error al agregar resena'
        });
    }
};

const actualizarResena = async (req, res) => {
    try {
        const { comentario, calificacion } = req.body;

        if (!Number.isInteger(calificacion) || calificacion < 1 || calificacion > 5) {
            return res.status(400).json({
                mensaje: 'La calificacion debe ser entre 1 y 5'
            });
        }

        const resultado = await Resena.update({
            comentario,
            calificacion
        }, {
            where: {
                idresena: req.params.id
            }
        });

        if (resultado[0] === 0) {
            return res.status(404).json({
                mensaje: 'Resena no encontrada o sin cambios'
            });
        }

        res.json({
            mensaje: 'Resena actualizada correctamente'
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            mensaje: 'Error al actualizar resena'
        });
    }
};

const eliminarResena = async (req, res) => {
    try {
        const resultado = await Resena.destroy({
            where: {
                idresena: req.params.id
            }
        });

        if (resultado === 0) {
            return res.status(404).json({
                mensaje: 'Resena no encontrada'
            });
        }

        res.json({
            mensaje: 'Resena eliminada correctamente'
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            mensaje: 'Error al eliminar resena'
        });
    }
};

const obtenerPromedio = async (req, res) => {
    try {
        const promedio = await Resena.findAll({
            attributes: [
                [sequelize.fn('AVG', sequelize.col('calificacion')), 'promedio'],
                [sequelize.fn('COUNT', sequelize.literal('*')), 'total_resenas']
            ],
            where: {
                idpelicula: req.params.idpelicula
            }
        });

        res.json(promedio);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            mensaje: 'Error al obtener promedio'
        });
    }
};

module.exports = {
    obtenerResenas,
    agregarResena,
    actualizarResena,
    eliminarResena,
    obtenerPromedio
};