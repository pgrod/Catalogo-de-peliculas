export interface Pelicula {
    idpelicula: number;
    idtmdb: number;
    titulo: string;
    descripcion: string;
    genero: string;
    anio: number;
    imagen: string;
    precioRenta: number | string;
    disponible: boolean;
}