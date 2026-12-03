import type { Metadata } from "next";
import "./globals.css";
import ProviderUsuario from "./Provider/ProviderUsuario";

export const metadata: Metadata = {
    title: "Catálogo de películas",
    description: "Sistema de catálogo y renta de películas",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es">
            <body>
                <ProviderUsuario>
                    {children}
                </ProviderUsuario>
            </body>
        </html>
    );
}