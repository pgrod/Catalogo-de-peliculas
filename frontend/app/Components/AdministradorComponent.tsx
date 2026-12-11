"use client";

import { useContext, useState } from "react";
import { ContextUsuario } from "../Context/ContextUsuario";
import { Usuario } from "../modelos/Usuario";

export default function AdministradorComponent() {

    const {
        usuario,
        usuarios,
        obtenerUsuarios,
        actualizarUsuario,
        eliminarUsuario
    } = useContext(ContextUsuario);

    const [idEditar, setIdEditar] = useState<number | null>(null);
    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");

    if (usuario?.rol !== "admin") {
        return (
            <p className="text-red-500 text-center mt-10">
                No tienes permiso para acceder a esta página.
            </p>
        );
    }

    const editar = (usuarioEditar: Usuario) => {
        setIdEditar(usuarioEditar.idusuario);
        setNombre(usuarioEditar.nombre);
        setCorreo(usuarioEditar.correo);
    };

    const guardar = async () => {
        if (idEditar !== null && nombre.trim() && correo.trim()) {
            await actualizarUsuario(idEditar, nombre, correo);
            setIdEditar(null);
        }
    };

    const eliminar = async (id: number) => {
        if (confirm("¿Deseas eliminar este usuario?")) {
            await eliminarUsuario(id);
        }
    };

    return (
        <div className="max-w-6xl mx-auto p-6 text-white">

            <h1 className="text-3xl font-bold mb-6">
                Panel de Administrador
            </h1>

            <h2 className="text-xl font-bold mb-4">
                Administración de usuarios
            </h2>

            <button
                onClick={obtenerUsuarios}
                className="bg-red-600 px-4 py-2 rounded mb-6"
            >
                Mostrar usuarios
            </button>

            {idEditar !== null && (
                <div className="bg-neutral-800 p-4 rounded mb-6">

                    <h2 className="text-xl font-bold mb-4">
                        Editar usuario
                    </h2>

                    <input
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        placeholder="Nombre"
                        className="bg-neutral-700 p-2 rounded mr-3"
                    />

                    <input
                        type="email"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                        placeholder="Correo"
                        className="bg-neutral-700 p-2 rounded mr-3"
                    />

                    <button
                        onClick={guardar}
                        className="bg-green-600 px-4 py-2 rounded mr-2"
                    >
                        Guardar
                    </button>

                    <button
                        onClick={() => setIdEditar(null)}
                        className="bg-gray-600 px-4 py-2 rounded"
                    >
                        Cancelar
                    </button>

                </div>
            )}

            <table className="w-full bg-neutral-800 text-left">

                <thead className="bg-neutral-700">
                    <tr>
                        <th className="p-3">ID</th>
                        <th className="p-3">Nombre</th>
                        <th className="p-3">Correo</th>
                        <th className="p-3">Rol</th>
                        <th className="p-3">Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {usuarios.map((u) => (
                        <tr key={u.idusuario} className="border-b border-neutral-700">

                            <td className="p-3">{u.idusuario}</td>
                            <td className="p-3">{u.nombre}</td>
                            <td className="p-3">{u.correo}</td>
                            <td className="p-3">{u.rol}</td>

                            <td className="p-3">

                                <button
                                    onClick={() => editar(u)}
                                    className="bg-blue-600 px-3 py-1 rounded mr-2"
                                >
                                    Editar
                                </button>

                                {u.idusuario !== usuario.idusuario && (
                                    <button
                                        onClick={() => eliminar(u.idusuario)}
                                        className="bg-red-600 px-3 py-1 rounded"
                                    >
                                        Eliminar
                                    </button>
                                )}

                            </td>

                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}