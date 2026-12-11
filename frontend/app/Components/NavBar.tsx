"use client";

import { useContext } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ContextUsuario } from "../Context/ContextUsuario";
import { ContextCarrito } from "../Context/ContextCarrito";
import { ContextFavoritos } from "../Context/ContextFavoritos";

export default function NavBar() {

    const { usuario, cerrarSesion } = useContext(ContextUsuario);
    const { carrito } = useContext(ContextCarrito);
    const { favoritos } = useContext(ContextFavoritos);

    const router = useRouter();
    const ruta = usePathname();

    const salir = () => {
        cerrarSesion();
        router.push("/");
    };

    const claseEnlace = (destino: string) =>
        `flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
            ruta === destino
                ? "bg-zinc-800 text-white"
                : "text-gray-300 hover:text-white hover:bg-zinc-900"
        }`;

    return (
        <nav className="bg-zinc-900 border-b border-zinc-800">

            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">

                <div className="flex flex-wrap items-center gap-6">

                    <span className="text-red-600 font-bold text-xl">
                        Catálogo de Películas
                    </span>

                    <div className="flex flex-wrap items-center gap-1">

                        <Link href="/Peliculas" className={claseEnlace("/Peliculas")}>
                            Películas
                        </Link>

                        <Link href="/Favoritos" className={claseEnlace("/Favoritos")}>
                            Favoritos
                            <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                {favoritos.length}
                            </span>
                        </Link>

                        <Link href="/Carrito" className={claseEnlace("/Carrito")}>
                            Carrito
                            <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                {carrito.length}
                            </span>
                        </Link>

                        <Link href="/Rentas" className={claseEnlace("/Rentas")}>
                            Mis Rentas
                        </Link>

                        {usuario?.rol === "admin" && (
    <Link href="/Administrador" className={claseEnlace("/Administrador")}>
        Administrador
    </Link>
)}

                    </div>

                </div>

                <div className="flex items-center gap-4">

                    <span className="text-gray-300">
                        {usuario?.nombre}
                    </span>

                    <button
                        onClick={salir}
                        className="bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded-lg cursor-pointer"
                    >
                        Cerrar sesión
                    </button>

                </div>

            </div>

        </nav>
    );
}
