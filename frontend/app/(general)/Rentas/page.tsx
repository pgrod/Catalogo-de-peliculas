"use client";

import { useContext } from "react";
import Link from "next/link";
import { ContextUsuario } from "../../Context/ContextUsuario";
import { ContextRentas } from "../../Context/ContextRentas";

const COLORES_ESTADO: Record<string, string> = {
    Activa: "bg-green-900 text-green-400",
    Devuelta: "bg-zinc-700 text-sky-300",
    Vencida: "bg-red-900 text-red-400",
    Cancelada: "bg-amber-900 text-amber-400"
};

// "2026-12-04" -> "04/12/2026" (sin pasar por Date para evitar desfases de zona horaria)
function formatearFecha(fecha: string): string {
    const partes = fecha.slice(0, 10).split("-");

    if (partes.length !== 3) {
        return fecha || "-";
    }

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

export default function PaginaRentas() {

    const { usuario } = useContext(ContextUsuario);
    const { rentas, actualizarEstadoRenta } = useContext(ContextRentas);

    // Mas recientes primero
    const rentasOrdenadas = [...rentas].sort((a, b) => b.idrenta - a.idrenta);

    if (!usuario) {
        return (
            <main className="max-w-3xl mx-auto p-6">
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-10 text-center">
                    <p className="text-gray-300 mb-4">
                        Inicia sesión para ver tus rentas.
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
        <main className="max-w-4xl mx-auto p-6">

            <h1 className="text-3xl font-bold mb-6">
                Mis Rentas
            </h1>

            {rentasOrdenadas.length === 0 ? (
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-10 text-center">
                    <p className="text-gray-300 text-lg">
                        Aún no has realizado ninguna renta.
                    </p>
                    <p className="text-gray-400 mt-2">
                        Cuando confirmes una renta desde tu carrito aparecerá aquí.
                    </p>
                </div>
            ) : (
                <div className="flex flex-col gap-4">

                    {rentasOrdenadas.map((renta) => (
                        <div
                            key={renta.idrenta}
                            className="bg-zinc-900 border border-zinc-800 rounded-xl p-6"
                        >

                            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">

                                <h2 className="text-xl font-bold">
                                    Renta #{renta.idrenta}
                                </h2>

                                <span className={`px-3 py-1 rounded-full text-sm font-bold ${COLORES_ESTADO[renta.estado] || "bg-zinc-700 text-gray-300"}`}>
                                    {renta.estado}
                                </span>

                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-gray-300">

                                <div>
                                    <p className="text-gray-400 text-sm">Fecha de renta</p>
                                    <p>{formatearFecha(renta.fecha_renta)}</p>
                                </div>

                                <div>
                                    <p className="text-gray-400 text-sm">Fecha de vencimiento</p>
                                    <p>{formatearFecha(renta.fecha_vencimiento)}</p>
                                </div>

                                <div>
                                    <p className="text-gray-400 text-sm">Total pagado</p>
                                    <p className="text-white font-bold">
                                        ${Number(renta.total).toFixed(2)}
                                    </p>
                                </div>

                            </div>

                            <div className="mt-4 border-t border-zinc-800 pt-4">

                                {renta.DetalleRenta && renta.DetalleRenta.length > 0 ? (
                                    <ul className="flex flex-col gap-1 text-gray-300">
                                        {renta.DetalleRenta.map((detalle) => (
                                            <li
                                                key={detalle.iddetalle ?? detalle.idpelicula}
                                                className="flex justify-between"
                                            >
                                                <span>{detalle.Pelicula?.titulo || `Película #${detalle.idpelicula}`}</span>
                                                <span>${Number(detalle.precio_unitario).toFixed(2)}</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-gray-400 text-sm">
                                        Renta consolidada (sin detalle de películas).
                                    </p>
                                )}

                            </div>

                            {renta.estado === "Activa" && (
                                <button
                                    onClick={() => actualizarEstadoRenta(renta.idrenta, "Devuelta")}
                                    className="mt-4 bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded-lg cursor-pointer"
                                >
                                    Marcar como Devuelta
                                </button>
                            )}

                        </div>
                    ))}

                </div>
            )}

        </main>
    );
}
