"use client";

import { createContext } from "react";
import { Renta } from "../modelos/Renta";

interface ContextRentasType {
    rentas: Renta[];
    obtenerRentas: () => Promise<void>;
    registrarRenta: (diasRenta?: number) => Promise<boolean>;
    actualizarEstadoRenta: (idrenta: number, estado: string) => Promise<boolean>;
}

export const ContextRentas = createContext<ContextRentasType>({
    rentas: [],
    obtenerRentas: async () => {},
    registrarRenta: async () => false,
    actualizarEstadoRenta: async () => false
});
