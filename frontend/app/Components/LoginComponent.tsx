"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { ContextUsuario } from "../Context/ContextUsuario";

export default function LoginComponent() {

    const { login } = useContext(ContextUsuario);

    const [correo, setCorreo] = useState("");
    const [password, setPassword] = useState("");
    const [mensaje, setMensaje] = useState("");

    const router = useRouter();

    const iniciarSesion = async () => {

        if (correo === "" || password === "") {
            setMensaje("Complete todos los campos");
            return;
        }

        const resultado = await login(correo, password);

        if (resultado) {
            // TEMPORAL: volver a "/Peliculas" cuando esa vista este lista
            router.push("/Favoritos");
        } else {
            setMensaje("Correo o contraseña incorrectos");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-zinc-950">

            <div className="bg-zinc-900 p-10 rounded-xl w-full max-w-md shadow-lg">

                <h1 className="text-red-600 text-3xl font-bold text-center mb-2">
                    Catalogo de Peliculas
                </h1>

                <h2 className="text-white text-xl text-center mb-8">
                    Iniciar sesión
                </h2>

                <label className="text-gray-300">
                    Correo electrónico
                </label>

                <input
                    type="email"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    placeholder="Ingrese su correo"
                    className="w-full p-3 mt-2 mb-4 bg-zinc-800 text-white rounded-lg"
                />

                <label className="text-gray-300">
                    Contraseña
                </label>

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Ingrese su contraseña"
                    className="w-full p-3 mt-2 mb-4 bg-zinc-800 text-white rounded-lg"
                />

                {mensaje && (
                    <p className="text-red-500 text-center mb-4">
                        {mensaje}
                    </p>
                )}

                <button
                    onClick={iniciarSesion}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold p-3 rounded-lg cursor-pointer"
                >
                    Iniciar sesión
                </button>

            </div>

        </div>
    );
}