"use client";

import { useState, useEffect, ReactNode } from "react";
import { ContextPelicula } from "../Context/ContextPelicula";
import { PeliculaTMDB } from "../modelos/PeliculaTMDB";

export default function ProviderPelicula({ children }: { children: ReactNode }) {

    const [peliculas, setPeliculas] = useState<PeliculaTMDB[]>([]);

const [peliculaSeleccionada, setPeliculaSeleccionada] =
    useState<PeliculaTMDB | null>(null);

const seleccionarPelicula = (pelicula: PeliculaTMDB) => {
    setPeliculaSeleccionada(pelicula);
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
        obtenerPeliculas,
        buscarPeliculas,
        seleccionarPelicula
    }}>
        {children}
    </ContextPelicula.Provider>
);
}