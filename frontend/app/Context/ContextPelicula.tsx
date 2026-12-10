"use client";

import { createContext } from "react";
import { PeliculaTMDB } from "../modelos/PeliculaTMDB";

interface ContextPeliculaType {
    peliculas: PeliculaTMDB[];
    peliculaSeleccionada: PeliculaTMDB | null;
    idPeliculaBD: number | null;
    obtenerPeliculas: () => Promise<void>;
    buscarPeliculas: (nombre: string) => Promise<void>;
    seleccionarPelicula: (pelicula: PeliculaTMDB) => void;
}

export const ContextPelicula = createContext<ContextPeliculaType>({
    peliculas: [],
    peliculaSeleccionada: null,
    idPeliculaBD: null,
    obtenerPeliculas: async () => {},
    buscarPeliculas: async () => {},
    seleccionarPelicula: () => {}
});