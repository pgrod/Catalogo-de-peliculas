"use client";

import { createContext } from "react";
import { Usuario } from "../modelos/Usuario";

interface ContextUsuarioType {
    usuario: Usuario | null;
    login: (correo: string, password: string) => Promise<boolean>;
    cerrarSesion: () => void;
}

export const ContextUsuario = createContext<ContextUsuarioType>({
    usuario: null,
    login: async () => false,
    cerrarSesion: () => {}
});