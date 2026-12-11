"use client";

import { createContext } from "react";
import { Usuario } from "../modelos/Usuario";

interface ContextUsuarioType {
    usuario: Usuario | null;
    usuarios: Usuario[];
    login: (correo: string, password: string) => Promise<boolean>;
    cerrarSesion: () => void;
    obtenerUsuarios: () => Promise<void>;
    actualizarUsuario: (id: number, nombre: string, correo: string) => Promise<void>;
    eliminarUsuario: (id: number) => Promise<void>;
}

export const ContextUsuario = createContext<ContextUsuarioType>({
    usuario: null,
    usuarios: [],
    login: async () => false,
    cerrarSesion: () => {},
    obtenerUsuarios: async () => {},
    actualizarUsuario: async () => {},
    eliminarUsuario: async () => {}
});