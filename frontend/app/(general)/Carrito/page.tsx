"use client";

import { useContext, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ContextUsuario } from "../../Context/ContextUsuario";
import { ContextCarrito } from "../../Context/ContextCarrito";
import { ContextRentas } from "../../Context/ContextRentas";

const OPCIONES_DIAS = [3, 5, 7];

export default function PaginaCarrito() {

    const { usuario } = useContext(ContextUsuario);
    const { carrito, totalCarrito, eliminarDelCarrito, vaciarCarrito } = useContext(ContextCarrito);
    const { registrarRenta } = useContext(ContextRentas);

    const router = useRouter();

    const [dias, setDias] = useState<number>(3);
    const [procesando, setProcesando] = useState(false);
    const [rentaExitosa, setRentaExitosa] = useState(false);
    const [error, setError] = useState("");

    const confirmarRenta = async () => {
        setError("");
        setProcesando(true);

        const exito = await registrarRenta(dias);

        setProcesando(false);

        if (exito) {
            setRentaExitosa(true);
            setTimeout(() => router.push("/Rentas"), 1500);
        } else {
            setError("No se pudo registrar la renta. Intenta de nuevo.");
        }
    };

    const vaciar = async () => {
        setError("");

        const exito = await vaciarCarrito();

        if (!exito) {
            setError("No se pudo vaciar el carrito.");
        }
    };

    if (!usuario) {
        return (
            <main className="max-w-3xl mx-auto p-6">
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-10 text-center">
                    <p className="text-gray-300 mb-4">
                        Inicia sesión para ver tu carrito.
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

    if (rentaExitosa) {
        return (
            <main className="max-w-3xl mx-auto p-6">
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-10 text-center">
                    <p className="text-green-500 text-xl font-bold mb-2">
                        ¡Renta confirmada!
                    </p>
                    <p className="text-gray-400">
                        Redirigiendo a tus rentas...
                    </p>
                </div>
            </main>
        );
    }

    return (
        <main className="max-w-6xl mx-auto p-6">

            <h1 className="text-3xl font-bold mb-6">
                Mi Carrito
            </h1>

            {carrito.length === 0 ? (
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-10 text-center">
                    <p className="text-gray-300 text-lg">
                        Tu carrito está vacío.
                    </p>
                    <p className="text-gray-400 mt-2">
                        Agrega películas desde el catálogo o desde tus favoritos.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    <div className="lg:col-span-2 flex flex-col gap-4">

                        {carrito.map((item) => (
                            <div
                                key={item.idcarrito}
                                className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-center gap-4"
                            >

                                {item.Pelicula?.poster_url ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                        src={item.Pelicula.poster_url}
                                        alt={item.Pelicula.titulo}
                                        className="w-16 h-24 object-cover rounded-lg"
                                    />
                                ) : (
                                    <div className="w-16 h-24 bg-zinc-800 rounded-lg flex items-center justify-center text-gray-400 text-xs text-center">
                                        Sin imagen
                                    </div>
                                )}

                                <div className="flex-1">
                                    <h2 className="text-white font-bold">
                                        {item.Pelicula?.titulo || "Película sin título"}
                                    </h2>
                                    <p className="text-gray-400 text-sm">
                                        {item.Pelicula?.anio || "Año desconocido"}
                                    </p>
                                    <p className="text-gray-300 mt-1">
                                        ${Number(item.Pelicula?.precio_renta || 0).toFixed(2)}
                                    </p>
                                </div>

                                <button
                                    onClick={() => eliminarDelCarrito(item.idcarrito)}
                                    className="bg-zinc-800 hover:bg-zinc-700 text-gray-300 px-4 py-2 rounded-lg cursor-pointer"
                                >
                                    Quitar
                                </button>

                            </div>
                        ))}

                    </div>

                    <aside className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 h-fit flex flex-col gap-4">

                        <h2 className="text-xl font-bold">
                            Resumen
                        </h2>

                        <div className="flex justify-between text-gray-300">
                            <span>Películas</span>
                            <span>{carrito.length}</span>
                        </div>

                        <div>
                            <label className="text-gray-300">
                                Días de renta
                            </label>
                            <select
                                value={dias}
                                onChange={(e) => setDias(Number(e.target.value))}
                                className="w-full p-3 mt-2 bg-zinc-800 text-white rounded-lg"
                            >
                                {OPCIONES_DIAS.map((opcion) => (
                                    <option key={opcion} value={opcion}>
                                        {opcion} días
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex justify-between text-white text-lg font-bold border-t border-zinc-800 pt-4">
                            <span>Total a pagar</span>
                            <span>${totalCarrito.toFixed(2)}</span>
                        </div>

                        {error && (
                            <p className="text-red-500 text-center">
                                {error}
                            </p>
                        )}

                        <button
                            onClick={confirmarRenta}
                            disabled={procesando}
                            className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-bold p-3 rounded-lg cursor-pointer"
                        >
                            {procesando ? "Procesando..." : "Confirmar Renta"}
                        </button>

                        <button
                            onClick={vaciar}
                            disabled={procesando}
                            className="w-full bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50 text-gray-300 p-3 rounded-lg cursor-pointer"
                        >
                            Vaciar carrito
                        </button>

                    </aside>

                </div>
            )}

        </main>
    );
}
