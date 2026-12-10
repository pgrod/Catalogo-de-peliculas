export interface PeliculaInfo {
    idpelicula?: number;
    idtmdb: number;
    titulo: string;
    sinopsis?: string;
    poster_url?: string;
    anio?: number;
    precio_renta: number;
    disponible?: boolean;
}

export interface Favorito {
    idfavorito: number;
    idusuario: number;
    idpelicula: number;
    fecha_agregado?: string;
    Pelicula?: PeliculaInfo;
}

// Convierte la pelicula que responde el Backend (columnas: descripcion, imagen,
// precioRenta...) al modelo PeliculaInfo del frontend. Se reutiliza en los 3 Providers.
export function normalizarPelicula(crudo: unknown): PeliculaInfo | undefined {
    if (!crudo || typeof crudo !== "object") {
        return undefined;
    }

    const p = crudo as Record<string, unknown>;

    const texto = (valor: unknown): string | undefined =>
        typeof valor === "string" ? valor : undefined;

    const numero = (valor: unknown): number | undefined =>
        valor === null || valor === undefined || Number.isNaN(Number(valor))
            ? undefined
            : Number(valor);

    return {
        idpelicula: numero(p.idpelicula),
        idtmdb: numero(p.idtmdb) ?? 0,
        titulo: texto(p.titulo) ?? "",
        sinopsis: texto(p.sinopsis ?? p.descripcion),
        poster_url: texto(p.poster_url ?? p.imagen),
        anio: numero(p.anio),
        precio_renta: numero(p.precio_renta ?? p.precioRenta) ?? 0,
        disponible: typeof p.disponible === "boolean" ? p.disponible : undefined
    };
}
