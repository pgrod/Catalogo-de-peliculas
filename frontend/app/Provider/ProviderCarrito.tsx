"use client";

import { useContext, useEffect, useState, ReactNode } from "react";
import { ContextCarrito } from "../Context/ContextCarrito";
import { ContextUsuario } from "../Context/ContextUsuario";
import { ItemCarrito } from "../modelos/Carrito";
import { normalizarPelicula } from "../modelos/Favorito";

const URL_CARRITO = "http://localhost:3001/api/carrito";

async function pedirCarrito(idusuario: number): Promise<{ items: ItemCarrito[]; total: number }> {
    try {
        const respuesta = await fetch(`${URL_CARRITO}/${idusuario}`);

        if (!respuesta.ok) {
            return { items: [], total: 0 };
        }

        const datos = await respuesta.json();

        // El Backend responde { total, items }; se acepta tambien { carrito: [...] }
        const lista: Record<string, unknown>[] = datos.items || datos.carrito || [];

        return {
            items: lista.map((i) => ({
                idcarrito: Number(i.idcarrito),
                idusuario: Number(i.idusuario),
                idpelicula: Number(i.idpelicula),
                fecha_agregado: typeof i.fecha_agregado === "string" ? i.fecha_agregado : undefined,
                Pelicula: normalizarPelicula(i.Pelicula ?? i.pelicula)
            })),
            total: Number(datos.total || 0)
        };

    } catch (error) {
        console.log(error);
        return { items: [], total: 0 };
    }
}

export default function ProviderCarrito({ children }: { children: ReactNode }) {

    const { usuario } = useContext(ContextUsuario);
    const idusuario = usuario?.idusuario;

    const [carrito, setCarrito] = useState<ItemCarrito[]>([]);
    const [totalCarrito, setTotalCarrito] = useState<number>(0);

    const obtenerCarrito = async () => {
        if (!idusuario) {
            return;
        }

        const datos = await pedirCarrito(idusuario);
        setCarrito(datos.items);
        setTotalCarrito(datos.total);
    };

    // Carga automatica cuando cambia el usuario
    useEffect(() => {
        if (!idusuario) {
            return;
        }

        let activo = true;

        pedirCarrito(idusuario).then((datos) => {
            if (activo) {
                setCarrito(datos.items);
                setTotalCarrito(datos.total);
            }
        });

        return () => {
            activo = false;
        };
    }, [idusuario]);

    const agregarAlCarrito = async (idtmdb: number) => {
        if (!idusuario) {
            return false;
        }

        try {
            const respuesta = await fetch(URL_CARRITO, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    idusuario,
                    idtmdb
                })
            });

            if (!respuesta.ok) {
                return false;
            }

            await obtenerCarrito();

            return true;

        } catch (error) {
            console.log(error);
            return false;
        }
    };

    const eliminarDelCarrito = async (idcarrito: number) => {
        try {
            const respuesta = await fetch(`${URL_CARRITO}/${idcarrito}`, {
                method: "DELETE"
            });

            if (!respuesta.ok) {
                return false;
            }

            await obtenerCarrito();

            return true;

        } catch (error) {
            console.log(error);
            return false;
        }
    };

    const vaciarCarrito = async () => {
        if (!idusuario) {
            return false;
        }

        try {
            const respuesta = await fetch(`${URL_CARRITO}/vaciar/${idusuario}`, {
                method: "DELETE"
            });

            if (!respuesta.ok) {
                return false;
            }

            setCarrito([]);
            setTotalCarrito(0);

            return true;

        } catch (error) {
            console.log(error);
            return false;
        }
    };

    return (
        <ContextCarrito.Provider value={{
            // Sin sesion iniciada no se muestran datos de un usuario anterior
            carrito: idusuario ? carrito : [],
            totalCarrito: idusuario ? totalCarrito : 0,
            obtenerCarrito,
            agregarAlCarrito,
            eliminarDelCarrito,
            vaciarCarrito
        }}>
            {children}
        </ContextCarrito.Provider>
    );
}
