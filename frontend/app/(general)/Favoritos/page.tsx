"use client";

import { useContext, useState } from "react";
import Link from "next/link";
import { ContextUsuario } from "../../Context/ContextUsuario";
import { ContextFavoritos } from "../../Context/ContextFavoritos";
import { ContextCarrito } from "../../Context/ContextCarrito";

export default function PaginaFavoritos() {

    const { usuario } = useContext(ContextUsuario);
    const { favoritos, eliminarFavorito } = useContext(ContextFavoritos);
    const { agregarAlCarrito } = useContext(ContextCarrito);

    // Mensaje de feedback por favorito: { idfavorito: { texto, exito } }
    const [mensajes, setMensajes] = useState<Record<number, { texto: string; exito: boolean }>>({});

    const enviarAlCarrito = async (idfavorito: number, idtmdb: number | undefined) => {
        if (!idtmdb) {
            return;
        }

        const exito = await agregarAlCarrito(idtmdb);

        setMensajes((anteriores) => ({
            ...anteriores,
            [idfavorito]: {
                exito,
                texto: exito
                    ? "Agregada al carrito"
                    : "No se pudo agregar (¿ya está en el carrito?)"
            }
        }));
    };

    if (!usuario) {
        return (
            <main className="max-w-3xl mx-auto p-6">
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-10 text-center">
                    <p className="text-gray-300 mb-4">
                        Inicia sesión para ver tus películas favoritas.
                    </p>
                    <Link
                        href="/"
                        className="inline-block bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-lg"
                    >
                        Ir a iniciar sesión
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="max-w-7xl mx-auto p-6">

            <h1 className="text-3xl font-bold mb-6">
                Mis Favoritos
            </h1>

            {favoritos.length === 0 ? (
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-10 text-center">
                    <p className="text-gray-300 text-lg">
                        Aún no tienes películas en favoritos.
                    </p>
                    <p className="text-gray-400 mt-2">
                        Agrega películas desde el catálogo para verlas aquí.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                    {favoritos.map((fav) => (
                        <div
                            key={fav.idfavorito}
                            className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden flex flex-col"
                        >

                            {fav.Pelicula?.poster_url ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={fav.Pelicula.poster_url}
                                    alt={fav.Pelicula.titulo}
                                    className="w-full aspect-[2/3] object-cover"
                                />
                            ) : (
                                <div className="w-full aspect-[2/3] bg-zinc-800 flex items-center justify-center text-gray-400">
                                    Sin imagen
                                </div>
                            )}

                            <div className="p-4 flex flex-col gap-2 flex-1">

                                <h2 className="text-white font-bold text-lg">
                                    {fav.Pelicula?.titulo || "Película sin título"}
                                </h2>

                                <p className="text-gray-400 text-sm">
                                    {fav.Pelicula?.anio || "Año desconocido"}
                                </p>

                                <p className="text-gray-300">
                                    Renta: ${Number(fav.Pelicula?.precio_renta || 0).toFixed(2)}
                                </p>

                                {mensajes[fav.idfavorito] && (
                                    <p className={`text-sm ${mensajes[fav.idfavorito].exito ? "text-green-500" : "text-red-500"}`}>
                                        {mensajes[fav.idfavorito].texto}
                                    </p>
                                )}

                                <div className="mt-auto flex flex-col gap-2 pt-2">

                                    <button
                                        onClick={() => enviarAlCarrito(fav.idfavorito, fav.Pelicula?.idtmdb)}
                                        disabled={!fav.Pelicula?.idtmdb}
                                        className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-bold p-2 rounded-lg cursor-pointer"
                                    >
                                        Agregar al carrito
                                    </button>

                                    <button
                                        onClick={() => eliminarFavorito(fav.idfavorito)}
                                        className="w-full bg-zinc-800 hover:bg-zinc-700 text-gray-300 p-2 rounded-lg cursor-pointer"
                                    >
                                        Quitar
                                    </button>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>
            )}

        </main>
    );
}
