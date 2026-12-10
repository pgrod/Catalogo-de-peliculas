"use client";

import { createContext } from "react";
import { ItemCarrito } from "../modelos/Carrito";

interface ContextCarritoType {
    carrito: ItemCarrito[];
    totalCarrito: number;
    obtenerCarrito: () => Promise<void>;
    agregarAlCarrito: (idtmdb: number) => Promise<boolean>;
    eliminarDelCarrito: (idcarrito: number) => Promise<boolean>;
    vaciarCarrito: () => Promise<boolean>;
}

export const ContextCarrito = createContext<ContextCarritoType>({
    carrito: [],
    totalCarrito: 0,
    obtenerCarrito: async () => {},
    agregarAlCarrito: async () => false,
    eliminarDelCarrito: async () => false,
    vaciarCarrito: async () => false
});
