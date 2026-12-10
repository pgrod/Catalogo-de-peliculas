"use client";

import { createContext } from "react";
import { Resena } from "../modelos/Resena";

export interface IContextResena {
    resenas: Resena[];
    promedio: number;
    obtenerResenas: (idpelicula: number) => Promise<void>;
    agregarResena: (resena: Resena) => Promise<void>;
    actualizarResena: (resena: Resena) => Promise<void>;
    eliminarResena: (id: number) => Promise<void>;
}

export const ContextResena = createContext<IContextResena>(
    {} as IContextResena
);