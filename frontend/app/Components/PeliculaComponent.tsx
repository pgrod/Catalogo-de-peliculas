"use client";

import { useContext } from "react";
import { ContextPelicula } from "../Context/ContextPelicula";

export default function PeliculaComponent() {

    const { peliculas, seleccionarPelicula } = useContext(ContextPelicula);

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {peliculas.map((pelicula) => (
                <div
                    key={pelicula.id}
                    className="bg-neutral-800 rounded-lg overflow-hidden text-white"
                >
                    {pelicula.poster_path && (
                        <img
                            src={`https://image.tmdb.org/t/p/w500${pelicula.poster_path}`}
                            alt={pelicula.title}
                            className="w-full aspect-[2/3] object-cover"
                        />
                    )}

                    <div className="p-3">
                        <h2 className="font-bold">
                            {pelicula.title}
                        </h2>

                        <p className="text-sm text-gray-400">
                            {pelicula.release_date}
                        </p>

                        <p className="text-yellow-400">
                            ⭐ {pelicula.vote_average}
                        </p>

                       <button
    onClick={() => {
        seleccionarPelicula(pelicula);
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }}
    className="bg-red-600 hover:bg-red-700 w-full rounded-lg p-2 mt-3"
>
    Ver detalles
</button>
                    </div>
                </div>
            ))}
        </div>
    );
}