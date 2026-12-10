"use client";

import { useState, useEffect, ReactNode } from "react";
import { ContextPelicula } from "../Context/ContextPelicula";
import { PeliculaTMDB } from "../modelos/PeliculaTMDB";

export default function ProviderPelicula({ children }: { children: ReactNode }) {

    const [peliculas, setPeliculas] = useState<PeliculaTMDB[]>([]);

    const [peliculaSeleccionada, setPeliculaSeleccionada] =
        useState<PeliculaTMDB | null>(null);

    const [idPeliculaBD, setIdPeliculaBD] =
        useState<number | null>(null);

    const seleccionarPelicula = async (pelicula: PeliculaTMDB) => {

        setIdPeliculaBD(null);
        setPeliculaSeleccionada(pelicula);

        try {
            const respuesta = await fetch("http://localhost:3001/peliculas", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    idtmdb: pelicula.id,
                    titulo: pelicula.title,
                    descripcion: pelicula.overview,
                    genero: pelicula.genre_ids.join(", "),
                    anio: Number(pelicula.release_date?.substring(0, 4)) || null,
                    imagen: pelicula.poster_path
                })
            });

            if (respuesta.ok) {
                const datos = await respuesta.json();
                setIdPeliculaBD(datos.idpelicula);
            } else {
                console.log("Error al guardar pelicula");
            }

        } catch (error) {
            console.log(error);
        }
    };

    const obtenerPeliculas = async () => {
        try {
            const respuesta = await fetch("http://localhost:3001/peliculas");

            if (respuesta.ok) {
                const datos = await respuesta.json();
                setPeliculas(datos);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const buscarPeliculas = async (nombre: string) => {
        try {
            const respuesta = await fetch(
                `http://localhost:3001/peliculas/buscar?nombre=${encodeURIComponent(nombre)}`
            );

            if (respuesta.ok) {
                const datos = await respuesta.json();
                setPeliculas(datos);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        obtenerPeliculas();
    }, []);

    return (
        <ContextPelicula.Provider value={{
            peliculas,
            peliculaSeleccionada,
            idPeliculaBD,
            obtenerPeliculas,
            buscarPeliculas,
            seleccionarPelicula
        }}>
            {children}
        </ContextPelicula.Provider>
    );
}