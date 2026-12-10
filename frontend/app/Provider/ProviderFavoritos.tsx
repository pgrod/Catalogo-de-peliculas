"use client";

import { useContext, useEffect, useState, ReactNode } from "react";
import { ContextFavoritos } from "../Context/ContextFavoritos";
import { ContextUsuario } from "../Context/ContextUsuario";
import { Favorito, normalizarPelicula } from "../modelos/Favorito";

const URL_FAVORITOS = "http://localhost:3001/api/favoritos";

async function pedirFavoritos(idusuario: number): Promise<Favorito[]> {
    try {
        const respuesta = await fetch(`${URL_FAVORITOS}/${idusuario}`);

        if (!respuesta.ok) {
            return [];
        }

        const datos = await respuesta.json();

        // El Backend responde un arreglo; se acepta tambien { favoritos: [...] }
        const lista: Record<string, unknown>[] = Array.isArray(datos)
            ? datos
            : datos.favoritos || [];

        return lista.map((f) => ({
            idfavorito: Number(f.idfavorito),
            idusuario: Number(f.idusuario),
            idpelicula: Number(f.idpelicula),
            fecha_agregado: typeof f.fecha_agregado === "string" ? f.fecha_agregado : undefined,
            Pelicula: normalizarPelicula(f.Pelicula ?? f.pelicula)
        }));

    } catch (error) {
        console.log(error);
        return [];
    }
}

export default function ProviderFavoritos({ children }: { children: ReactNode }) {

    const { usuario } = useContext(ContextUsuario);
    const idusuario = usuario?.idusuario;

    const [favoritos, setFavoritos] = useState<Favorito[]>([]);

    const obtenerFavoritos = async () => {
        if (!idusuario) {
            return;
        }

        setFavoritos(await pedirFavoritos(idusuario));
    };

    // Carga automatica cuando cambia el usuario
    useEffect(() => {
        if (!idusuario) {
            return;
        }

        let activo = true;

        pedirFavoritos(idusuario).then((lista) => {
            if (activo) {
                setFavoritos(lista);
            }
        });

        return () => {
            activo = false;
        };
    }, [idusuario]);

    const agregarFavorito = async (idtmdb: number) => {
        if (!idusuario) {
            return false;
        }

        try {
            const respuesta = await fetch(URL_FAVORITOS, {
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

            await obtenerFavoritos();

            return true;

        } catch (error) {
            console.log(error);
            return false;
        }
    };

    const eliminarFavorito = async (idfavorito: number) => {
        try {
            const respuesta = await fetch(`${URL_FAVORITOS}/${idfavorito}`, {
                method: "DELETE"
            });

            if (!respuesta.ok) {
                return false;
            }

            await obtenerFavoritos();

            return true;

        } catch (error) {
            console.log(error);
            return false;
        }
    };

    return (
        <ContextFavoritos.Provider value={{
            // Sin sesion iniciada no se muestran datos de un usuario anterior
            favoritos: idusuario ? favoritos : [],
            obtenerFavoritos,
            agregarFavorito,
            eliminarFavorito
        }}>
            {children}
        </ContextFavoritos.Provider>
    );
}
