"use client";

import { useContext, useState } from "react";
import { ContextPelicula } from "../Context/ContextPelicula";
import { ContextFavoritos } from "../Context/ContextFavoritos";
import { ContextCarrito } from "../Context/ContextCarrito";
import ResenaComponent from "./ResenaComponent";

export default function DetallePelicula() {
    const { peliculaSeleccionada } = useContext(ContextPelicula);
    const { agregarFavorito } = useContext(ContextFavoritos);
    const { agregarAlCarrito } = useContext(ContextCarrito);
    const [mensaje, setMensaje] = useState("");

    if (!peliculaSeleccionada) {
        return null;
    }

    const guardarFavorito = async () => {
        const ok = await agregarFavorito(peliculaSeleccionada.id);
        setMensaje(ok ? "Agregada a favoritos" : "Ya está en favoritos o inicia sesión");
    };

    const guardarCarrito = async () => {
        const ok = await agregarAlCarrito(peliculaSeleccionada.id);
        setMensaje(ok ? "Agregada al carrito" : "Ya está en el carrito o inicia sesión");
    };

    return (
        <div className="bg-neutral-800 rounded-lg p-6 mb-8 flex flex-col md:flex-row gap-6">
            {peliculaSeleccionada.poster_path && (
                <img
                    src={`https://image.tmdb.org/t/p/w500${peliculaSeleccionada.poster_path}`}
                    alt={peliculaSeleccionada.title}
                    className="w-56 rounded-lg"
                />
            )}

            <div className="flex flex-col justify-between">
                <div>
                    <h2 className="text-3xl font-bold mb-4">{peliculaSeleccionada.title}</h2>
                    <p className="text-gray-400 mb-3">
                        Fecha de estreno: {peliculaSeleccionada.release_date}
                    </p>
                    <p className="text-yellow-400 mb-4">⭐ {peliculaSeleccionada.vote_average}</p>
                    <h3 className="text-xl font-bold mb-2">Sinopsis</h3>
                    <p className="text-gray-300 mb-4">{peliculaSeleccionada.overview}</p>
                </div>

                <div>
                    {mensaje && <p className="text-green-400 text-sm mb-3">{mensaje}</p>}
                    <div className="flex flex-wrap gap-3">
                        <button
                            onClick={guardarFavorito}
                            className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-5 py-2.5 rounded-lg cursor-pointer"
                        >
                            + Agregar a Favoritos
                        </button>
                        <button
                            onClick={guardarCarrito}
                            className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-2.5 rounded-lg cursor-pointer"
                        >
                            + Agregar al Carrito
                        </button>
                    </div>
                </div>
                <ResenaComponent />
            </div>
        </div>
    );
}