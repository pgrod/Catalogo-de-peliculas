"use client";

import { useContext, useState } from "react";
import { ContextPelicula } from "../Context/ContextPelicula";

export default function BuscadorPelicula() {

    const [nombre, setNombre] = useState("");

    const { buscarPeliculas, obtenerPeliculas } = useContext(ContextPelicula);

    const buscar = () => {
        if (nombre.trim() === "") {
            obtenerPeliculas();
        } else {
            buscarPeliculas(nombre);
        }
    };

    return (
    <div className="flex gap-3 mb-8">
        <input
            type="text"
            placeholder="Buscar película..."
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="bg-neutral-800 text-white border border-neutral-700 rounded-lg p-3 w-full"
        />

        <button
            onClick={buscar}
            className="bg-red-600 hover:bg-red-700 text-white px-6 rounded-lg font-bold"
        >
            Buscar
        </button>
    </div>
);
}