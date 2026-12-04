"use client";

import { createContext } from "react";
import { Favorito } from "../modelos/Favorito";

interface ContextFavoritosType {
    favoritos: Favorito[];
    obtenerFavoritos: () => Promise<void>;
    agregarFavorito: (idtmdb: number) => Promise<boolean>;
    eliminarFavorito: (idfavorito: number) => Promise<boolean>;
}

export const ContextFavoritos = createContext<ContextFavoritosType>({
    favoritos: [],
    obtenerFavoritos: async () => {},
    agregarFavorito: async () => false,
    eliminarFavorito: async () => false
});
