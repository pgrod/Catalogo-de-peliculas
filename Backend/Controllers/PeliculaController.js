const Pelicula = require('../modelos/Pelicula');
const obtenerPeliculas = async (req, res) => {
    try {
        const respuesta = await fetch(
            'https://api.themoviedb.org/3/movie/popular?language=es-ES&page=1',
            {
                headers: {
                    Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
                    accept: 'application/json'
                }
            }
        );

        if (!respuesta.ok) {
            return res.status(respuesta.status).json({
                mensaje: 'Error en la API de TMDb'
            });
        }

        const datos = await respuesta.json();

        res.json(datos.results);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            mensaje: 'Error al obtener peliculas'
        });
    }
};

const buscarPeliculas = async (req, res) => {
    try {
        const { nombre } = req.query;

        if (!nombre || !nombre.trim()) {
            return res.status(400).json({
                mensaje: 'Ingrese el nombre de una pelicula'
            });
        }

        const respuesta = await fetch(
            `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(nombre)}&language=es-ES&page=1`,
            {
                headers: {
                    Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
                    accept: 'application/json'
                }
            }
        );

        if (!respuesta.ok) {
            return res.status(respuesta.status).json({
                mensaje: 'Error en la API de TMDb'
            });
        }

        const datos = await respuesta.json();

        res.json(datos.results);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            mensaje: 'Error al buscar peliculas'
        });
    }
};

const guardarPelicula = async (req, res) => {
    try {
        const {
            idtmdb,
            titulo,
            descripcion,
            genero,
            anio,
            imagen
        } = req.body;

        const [pelicula] = await Pelicula.findOrCreate({
            where: {
                idtmdb: idtmdb
            },
            defaults: {
                titulo,
                descripcion,
                genero,
                anio,
                imagen,
                precioRenta: 50,
                disponible: true
            }
        });

        res.json(pelicula);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            mensaje: 'Error al guardar pelicula'
        });
    }
};

module.exports = {
    obtenerPeliculas,
    buscarPeliculas,
    guardarPelicula
};