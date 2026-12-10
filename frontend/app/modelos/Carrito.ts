import { PeliculaInfo } from "./Favorito";

export interface ItemCarrito {
    idcarrito: number;
    idusuario: number;
    idpelicula: number;
    fecha_agregado?: string;
    Pelicula?: PeliculaInfo;
}
