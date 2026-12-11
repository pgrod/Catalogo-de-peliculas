"use client";

import { useState, useEffect, ReactNode } from "react";
import { ContextUsuario } from "../Context/ContextUsuario";
import { Usuario } from "../modelos/Usuario";

export default function ProviderUsuario({ children }: { children: ReactNode }) {

    const [usuario, setUsuario] = useState<Usuario | null>(null);
    const [usuarios, setUsuarios] = useState<Usuario[]>([]);

    useEffect(() => {
        const usuarioGuardado = localStorage.getItem("usuario");

        if (usuarioGuardado) {
            try {
                setUsuario(JSON.parse(usuarioGuardado));
            } catch (error) {
                console.log(error);
                localStorage.removeItem("usuario");
            }
        }
    }, []);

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

            if (respuesta.ok) {
                const datos = await respuesta.json();

                setUsuario(datos.usuario);
                localStorage.setItem("usuario", JSON.stringify(datos.usuario));

                return true;
            }

            return false;

        } catch (error) {
            console.log(error);
            return false;
        }
    };

    const cerrarSesion = () => {
        setUsuario(null);
        setUsuarios([]);
        localStorage.removeItem("usuario");
    };

    const obtenerUsuarios = async () => {
        try {
            const respuesta = await fetch("http://localhost:3001/usuarios");

            if (respuesta.ok) {
                const datos = await respuesta.json();
                setUsuarios(datos);
            }

        } catch (error) {
            console.log(error);
        }
    };

    const actualizarUsuario = async (
        id: number,
        nombre: string,
        correo: string
    ) => {
        try {
            const respuesta = await fetch(
                `http://localhost:3001/usuarios/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        nombre,
                        correo
                    })
                }
            );

            if (respuesta.ok) {
                await obtenerUsuarios();
            } else {
                alert("Error al actualizar usuario");
            }

        } catch (error) {
            console.log(error);
        }
    };

    const eliminarUsuario = async (id: number) => {
        try {
            const respuesta = await fetch(
                `http://localhost:3001/usuarios/${id}`,
                {
                    method: "DELETE"
                }
            );

            if (respuesta.ok) {
                await obtenerUsuarios();
            } else {
                alert("Error al eliminar usuario");
            }

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <ContextUsuario.Provider value={{
            usuario,
            usuarios,
            login,
            cerrarSesion,
            obtenerUsuarios,
            actualizarUsuario,
            eliminarUsuario
        }}>
            {children}
        </ContextUsuario.Provider>
    );
}