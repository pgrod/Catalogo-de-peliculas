import type { Metadata } from "next";
import "./globals.css";
import ProviderUsuario from "./Provider/ProviderUsuario";
import ProviderPelicula from "./Provider/ProviderPelicula";

export const metadata: Metadata = {
    title: "Catálogo de películas",
    description: "Catálogo y renta de películas",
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
                    <ProviderPelicula>
                        {children}
                    </ProviderPelicula>
                </ProviderUsuario>
            </body>
        </html>
    );
}