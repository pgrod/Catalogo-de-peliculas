"use client";

import { useMemo, useSyncExternalStore, ReactNode } from "react";
import { ContextUsuario } from "../Context/ContextUsuario";
import { Usuario } from "../modelos/Usuario";

const CLAVE_USUARIO = "usuario";

// Suscriptores del almacenamiento: permiten que React se entere de los cambios
// en localStorage (misma pestaña y otras pestañas).
const suscriptores = new Set<() => void>();

function suscribir(avisar: () => void) {
    suscriptores.add(avisar);
    window.addEventListener("storage", avisar);

    return () => {
        suscriptores.delete(avisar);
        window.removeEventListener("storage", avisar);
    };
}

function notificar() {
    suscriptores.forEach((avisar) => avisar());
}

function leerUsuarioGuardado(): string | null {
    return localStorage.getItem(CLAVE_USUARIO);
}

// En el servidor (y en la hidratacion inicial) no hay localStorage
function leerUsuarioServidor(): string | null {
    return null;
}

export default function ProviderUsuario({ children }: { children: ReactNode }) {

    const usuarioGuardado = useSyncExternalStore(
        suscribir,
        leerUsuarioGuardado,
        leerUsuarioServidor
    );

    const usuario = useMemo<Usuario | null>(() => {
        if (!usuarioGuardado) {
            return null;
        }

        try {
            return JSON.parse(usuarioGuardado) as Usuario;
        } catch {
            return null;
        }
    }, [usuarioGuardado]);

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

            localStorage.setItem(CLAVE_USUARIO, JSON.stringify(datos.usuario));
            notificar();

            return true;

        } catch (error) {
            console.log(error);
            return false;
        }
    };

    const cerrarSesion = () => {
        localStorage.removeItem(CLAVE_USUARIO);
        notificar();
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
