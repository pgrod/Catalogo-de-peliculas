"use client";

import { useState, ReactNode } from "react";
import { ContextUsuario } from "../Context/ContextUsuario";
import { Usuario } from "../modelos/Usuario";

export default function ProviderUsuario({ children }: { children: ReactNode }) {

    const [usuario, setUsuario] = useState<Usuario | null>(null);

    const login = async (correo: string, password: string) => {
        try {
            const respuesta = await fetch("http://localhost:3001/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    correo,
                    password
                })
            });

            if (!respuesta.ok) {
                return false;
            }

            const datos = await respuesta.json();

            setUsuario(datos.usuario);

            return true;

        } catch (error) {
            console.log(error);
            return false;
        }
    };

    const cerrarSesion = () => {
        setUsuario(null);
    };

    return (
        <ContextUsuario.Provider value={{
            usuario,
            login,
            cerrarSesion
        }}>
            {children}
        </ContextUsuario.Provider>
    );
}