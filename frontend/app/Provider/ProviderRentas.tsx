"use client";

import { useContext, useEffect, useState, ReactNode } from "react";
import { ContextCarrito } from "../Context/ContextCarrito";
import { ContextRentas } from "../Context/ContextRentas";
import { ContextUsuario } from "../Context/ContextUsuario";
import { Renta } from "../modelos/Renta";

const URL_RENTAS = "http://localhost:3001/api/rentas";

async function pedirRentas(idusuario: number): Promise<Renta[]> {
    try {
        const respuesta = await fetch(`${URL_RENTAS}/${idusuario}`);

        if (!respuesta.ok) {
            return [];
        }

        const datos = await respuesta.json();

        // El Backend responde un arreglo; se acepta tambien { rentas: [...] }
        const lista: Record<string, unknown>[] = Array.isArray(datos)
            ? datos
            : datos.rentas || [];

        return lista.map((r) => ({
            idrenta: Number(r.idrenta),
            idusuario: Number(r.idusuario),
            fecha_renta: String(r.fecha_renta ?? r.fechaRenta ?? ""),
            fecha_vencimiento: String(r.fecha_vencimiento ?? r.fechaVencimiento ?? ""),
            total: Number(r.total ?? 0),
            estado: r.estado as Renta["estado"]
        }));

    } catch (error) {
        console.log(error);
        return [];
    }
}

export default function ProviderRentas({ children }: { children: ReactNode }) {

    const { usuario } = useContext(ContextUsuario);
    const { obtenerCarrito } = useContext(ContextCarrito);
    const idusuario = usuario?.idusuario;

    const [rentas, setRentas] = useState<Renta[]>([]);

    const obtenerRentas = async () => {
        if (!idusuario) {
            return;
        }

        setRentas(await pedirRentas(idusuario));
    };

    // Carga automatica cuando cambia el usuario
    useEffect(() => {
        if (!idusuario) {
            return;
        }

        let activo = true;

        pedirRentas(idusuario).then((lista) => {
            if (activo) {
                setRentas(lista);
            }
        });

        return () => {
            activo = false;
        };
    }, [idusuario]);

    const registrarRenta = async (diasRenta: number = 3) => {
        if (!idusuario) {
            return false;
        }

        try {
            // El Backend espera el campo "dias" (no "dias_renta")
            const respuesta = await fetch(URL_RENTAS, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    idusuario,
                    dias: diasRenta
                })
            });

            if (!respuesta.ok) {
                return false;
            }

            await obtenerRentas();
            await obtenerCarrito();

            return true;

        } catch (error) {
            console.log(error);
            return false;
        }
    };

    const actualizarEstadoRenta = async (idrenta: number, estado: string) => {
        try {
            // El Backend define PUT /api/rentas/:idrenta (sin "/estado")
            const respuesta = await fetch(`${URL_RENTAS}/${idrenta}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    estado
                })
            });

            if (!respuesta.ok) {
                return false;
            }

            await obtenerRentas();

            return true;

        } catch (error) {
            console.log(error);
            return false;
        }
    };

    return (
        <ContextRentas.Provider value={{
            // Sin sesion iniciada no se muestran datos de un usuario anterior
            rentas: idusuario ? rentas : [],
            obtenerRentas,
            registrarRenta,
            actualizarEstadoRenta
        }}>
            {children}
        </ContextRentas.Provider>
    );
}
