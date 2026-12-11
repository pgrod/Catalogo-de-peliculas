"use client";

import { useContext, useState } from "react";
import { ContextPelicula } from "../Context/ContextPelicula";
import { ContextFavoritos } from "../Context/ContextFavoritos";
import { ContextCarrito } from "../Context/ContextCarrito";

export default function PeliculaComponent() {
    const { peliculas, seleccionarPelicula } = useContext(ContextPelicula);
    const { agregarFavorito } = useContext(ContextFavoritos);
    const { agregarAlCarrito } = useContext(ContextCarrito);

    const [avisos, setAvisos] = useState<Record<number, string>>({});

    const manejarFavorito = async (idtmdb: number) => {
        const ok = await agregarFavorito(idtmdb);
        setAvisos((prev) => ({
            ...prev,
            [idtmdb]: ok ? "Agregada a favoritos" : "Ya está en favoritos",
        }));
    };

    const manejarCarrito = async (idtmdb: number) => {
        const ok = await agregarAlCarrito(idtmdb);
        setAvisos((prev) => ({
            ...prev,
            [idtmdb]: ok ? "Agregada al carrito" : "Ya está en el carrito",
        }));
    };

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {peliculas.map((pelicula) => (
                <div
                    key={pelicula.id}
                    className="bg-neutral-800 rounded-lg overflow-hidden text-white flex flex-col"
                >
                    {pelicula.poster_path && (
                        <img
                            src={`https://image.tmdb.org/t/p/w500${pelicula.poster_path}`}
                            alt={pelicula.title}
                            className="w-full aspect-[2/3] object-cover"
                        />
                    )}

                    <div className="p-3 flex flex-col flex-1">
                        <h2 className="font-bold">{pelicula.title}</h2>
                        <p className="text-sm text-gray-400">{pelicula.release_date}</p>
                        <p className="text-yellow-400">⭐ {pelicula.vote_average}</p>

                        {avisos[pelicula.id] && (
                            <p className="text-xs text-green-400 mt-2">{avisos[pelicula.id]}</p>
                        )}

                        <div className="mt-auto flex flex-col gap-2 pt-3">
                            <button
                                onClick={() => {
                                    seleccionarPelicula(pelicula);
                                    window.scrollTo({ top: 0, behavior: "smooth" });
                                }}
                                className="bg-zinc-700 hover:bg-zinc-600 w-full rounded-lg p-2 text-sm cursor-pointer"
                            >
                                Ver detalles
                            </button>

                            <button
                                onClick={() => manejarFavorito(pelicula.id)}
                                className="bg-amber-600 hover:bg-amber-700 w-full rounded-lg p-2 text-sm font-semibold cursor-pointer"
                            >
                                + Favoritos
                            </button>

                            <button
                                onClick={() => manejarCarrito(pelicula.id)}
                                className="bg-red-600 hover:bg-red-700 w-full rounded-lg p-2 text-sm font-bold cursor-pointer"
                            >
                                + Carrito
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}