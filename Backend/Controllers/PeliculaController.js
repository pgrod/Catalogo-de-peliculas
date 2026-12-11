const construirPeticionTMDB = (urlBase) => {
    const credencial = (process.env.TMDB_TOKEN || process.env.TMDB_API_KEY || '').trim();

    if (credencial.startsWith('eyJ')) {
        return {
            url: urlBase,
            opciones: {
                headers: {
                    Authorization: `Bearer ${credencial}`,
                    accept: 'application/json'
                }
            }
        };
    }

    const separador = urlBase.includes('?') ? '&' : '?';
    return {
        url: `${urlBase}${separador}api_key=${credencial}`,
        opciones: {
            headers: {
                accept: 'application/json'
            }
        }
    };
};

const obtenerPeliculas = async (req, res) => {
    try {
        const { url, opciones } = construirPeticionTMDB(
            'https://api.themoviedb.org/3/movie/popular?language=es-ES&page=1'
        );

        const respuesta = await fetch(url, opciones);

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

        const { url, opciones } = construirPeticionTMDB(
            `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(nombre)}&language=es-ES&page=1`
        );

        const respuesta = await fetch(url, opciones);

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

module.exports = {
    obtenerPeliculas,
    buscarPeliculas
};