"use client";

import { ReactNode, useState } from "react";
import { ContextResena } from "../Context/ContextResena";
import { Resena } from "../modelos/Resena";

export default function ProviderResena({ children }: { children: ReactNode }) {

    const [resenas, setResenas] = useState<Resena[]>([]);
    const [promedio, setPromedio] = useState<number>(0);

    const url = "http://localhost:3001/resenas";

const obtenerResenas = async (idpelicula: number) => {
    try {
        const respuesta = await fetch(`${url}/${idpelicula}`);
        const datos = await respuesta.json();

        console.log("Resenas:", datos);

        if (respuesta.ok && Array.isArray(datos)) {
            setResenas(datos);
        } else {
            setResenas([]);
        }

        const respuestaPromedio = await fetch(`${url}/promedio/${idpelicula}`);
        const datosPromedio = await respuestaPromedio.json();

        if (respuestaPromedio.ok && Array.isArray(datosPromedio)) {
            setPromedio(Number(datosPromedio[0]?.promedio) || 0);
        } else {
            setPromedio(0);
        }

    } catch (error) {
        console.log("Error al obtener resenas:", error);
        setResenas([]);
        setPromedio(0);
    }
};

    const agregarResena = async (resena: Resena) => {
        const respuesta = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(resena)
        });

        if (respuesta.ok) {
            await obtenerResenas(resena.idpelicula);
        }
    };

    const actualizarResena = async (resena: Resena) => {
        const respuesta = await fetch(`${url}/${resena.idresena}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(resena)
        });

        if (respuesta.ok) {
            await obtenerResenas(resena.idpelicula);
        }
    };

    const eliminarResena = async (id: number) => {
        const resena = resenas.find(r => r.idresena === id);

        const respuesta = await fetch(`${url}/${id}`, {
            method: "DELETE"
        });

        if (respuesta.ok && resena) {
            await obtenerResenas(resena.idpelicula);
        }
    };

    return (
        <ContextResena.Provider value={{
            resenas,
            promedio,
            obtenerResenas,
            agregarResena,
            actualizarResena,
            eliminarResena
        }}>
            {children}
        </ContextResena.Provider>
    );
}