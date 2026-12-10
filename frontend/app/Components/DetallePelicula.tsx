"use client";

import { useContext } from "react";
import { ContextPelicula } from "../Context/ContextPelicula";
import ResenaComponent from "./ResenaComponent";

export default function DetallePelicula() {

    const { peliculaSeleccionada } = useContext(ContextPelicula);

    if (!peliculaSeleccionada) {
        return null;
    }

    return (
        <>
            <div className="bg-neutral-800 rounded-lg p-6 mb-8 flex flex-col md:flex-row gap-6">

                {peliculaSeleccionada.poster_path && (
                    <img
                        src={`https://image.tmdb.org/t/p/w500${peliculaSeleccionada.poster_path}`}
                        alt={peliculaSeleccionada.title}
                        className="w-56 rounded-lg"
                    />
                )}

                <div>
                    <h2 className="text-3xl font-bold mb-4">
                        {peliculaSeleccionada.title}
                    </h2>

                    <p className="text-gray-400 mb-3">
                        Fecha de estreno: {peliculaSeleccionada.release_date}
                    </p>

                    <p className="text-yellow-400 mb-4">
                        ⭐ {peliculaSeleccionada.vote_average}
                    </p>

                    <h3 className="text-xl font-bold mb-2">
                        Sinopsis
                    </h3>

                    <p className="text-gray-300">
                        {peliculaSeleccionada.overview}
                    </p>
                </div>

            </div>

            <ResenaComponent />
        </>
    );
}