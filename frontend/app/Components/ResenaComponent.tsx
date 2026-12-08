"use client";

import { useContext, useEffect, useState } from "react";
import { ContextResena } from "../Context/ContextResena";
import { ContextPelicula } from "../Context/ContextPelicula";
import { ContextUsuario } from "../Context/ContextUsuario";
import { Resena } from "../modelos/Resena";

export default function ResenaComponent() {

    const { usuario } = useContext(ContextUsuario);
    const { peliculaSeleccionada, idPeliculaBD } = useContext(ContextPelicula);

    const {
        resenas,
        promedio,
        obtenerResenas,
        agregarResena,
        actualizarResena,
        eliminarResena
    } = useContext(ContextResena);

    const [comentario, setComentario] = useState("");
    const [calificacion, setCalificacion] = useState(5);
    const [idresena, setIdresena] = useState<number | undefined>();

useEffect(() => {
    if (idPeliculaBD !== null) {
        obtenerResenas(idPeliculaBD);
    }

    setComentario("");
    setCalificacion(5);
    setIdresena(undefined);

}, [idPeliculaBD, peliculaSeleccionada]);

    const guardarResena = async () => {

     if (!usuario || idPeliculaBD === null || !comentario.trim()) {
    return;
}

        const resena: Resena = {
            idresena,
            idusuario: usuario.idusuario,
           idpelicula: idPeliculaBD,
            comentario,
            calificacion,
            fecha: new Date().toISOString().split("T")[0]
        };

        if (idresena !== undefined) {
            await actualizarResena(resena);
        } else {
            await agregarResena(resena);
        }

        setComentario("");
        setCalificacion(5);
        setIdresena(undefined);
    };

    const editarResena = (resena: Resena) => {
        setIdresena(resena.idresena);
        setComentario(resena.comentario);
        setCalificacion(resena.calificacion);
    };

    if (!peliculaSeleccionada) {
        return null;
    }

    return (
        <div className="bg-neutral-800 rounded-lg p-6 mb-8">

            <h2 className="text-2xl font-bold mb-4">
                Reseñas
            </h2>

            <p className="text-yellow-400 mb-4">
                ⭐ Promedio: {promedio.toFixed(1)} / 5
            </p>

            {usuario && (
                <div className="mb-6">

                    <textarea
                        className="w-full bg-neutral-700 rounded p-3 mb-3"
                        placeholder="Escribe tu comentario"
                        value={comentario}
                        onChange={e => setComentario(e.target.value)}
                    />

                    <select
                        className="bg-neutral-700 rounded p-2 mr-3"
                        value={calificacion}
                        onChange={e => setCalificacion(Number(e.target.value))}
                    >
                        <option value={1}>1 estrella</option>
                        <option value={2}>2 estrellas</option>
                        <option value={3}>3 estrellas</option>
                        <option value={4}>4 estrellas</option>
                        <option value={5}>5 estrellas</option>
                    </select>

                    <button
                        onClick={guardarResena}
                        className="bg-blue-600 rounded px-4 py-2"
                    >
                        {idresena !== undefined
                            ? "Actualizar reseña"
                            : "Agregar reseña"}
                    </button>

                </div>
            )}

            {resenas.length === 0 && (
                <p className="text-gray-400">
                    No hay reseñas todavía.
                </p>
            )}

            {resenas.map(resena => (
                <div
                    key={resena.idresena}
                    className="bg-neutral-700 rounded p-4 mb-3"
                >
                    <p className="text-yellow-400">
                        {"★".repeat(resena.calificacion)}
                    </p>

                    <p className="my-2">
                        {resena.comentario}
                    </p>

                    <p className="text-gray-400 text-sm">
                        {resena.fecha}
                    </p>

                    {usuario?.idusuario === resena.idusuario && (
                        <div className="flex gap-3 mt-3">

                            <button
                                className="text-blue-400"
                                onClick={() => editarResena(resena)}
                            >
                                Editar
                            </button>

                            <button
                                className="text-red-400"
                                onClick={() => {
                                    if (resena.idresena !== undefined) {
                                        eliminarResena(resena.idresena);
                                    }
                                }}
                            >
                                Eliminar
                            </button>

                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}