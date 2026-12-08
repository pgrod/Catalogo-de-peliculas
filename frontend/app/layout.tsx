import type { Metadata } from "next";
import "./globals.css";
import ProviderUsuario from "./Provider/ProviderUsuario";
import ProviderPelicula from "./Provider/ProviderPelicula";
import ProviderResena from "./Provider/ProviderResena";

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
                        <ProviderResena>
                            {children}
                        </ProviderResena>
                    </ProviderPelicula>
                </ProviderUsuario>
            </body>
        </html>
    );
}