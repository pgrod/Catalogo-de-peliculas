
import type { Metadata } from "next";
import "./globals.css";

import ProviderUsuario from "./Provider/ProviderUsuario";
import ProviderPelicula from "./Provider/ProviderPelicula";
import ProviderResena from "./Provider/ProviderResena";
import ProviderCarrito from "./Provider/ProviderCarrito";
import ProviderFavoritos from "./Provider/ProviderFavoritos";
import ProviderRentas from "./Provider/ProviderRentas";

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
                            <ProviderCarrito>
                                <ProviderFavoritos>
                                    <ProviderRentas>
                                        {children}
                                    </ProviderRentas>
                                </ProviderFavoritos>
                            </ProviderCarrito>
                        </ProviderResena>
                    </ProviderPelicula>
                </ProviderUsuario>
            </body>
        </html>
    );
}
