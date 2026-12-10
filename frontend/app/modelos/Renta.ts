import { PeliculaInfo } from "./Favorito";

export interface DetalleRenta {
    iddetalle?: number;
    idrenta: number;
    idpelicula: number;
    precio_unitario: number;
    Pelicula?: PeliculaInfo;
}

export interface Renta {
    idrenta: number;
    idusuario: number;
    fecha_renta: string;
    fecha_vencimiento: string;
    total: number;
    estado: "Activa" | "Devuelta" | "Vencida" | "Cancelada";
    DetalleRenta?: DetalleRenta[];
}
