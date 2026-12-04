import type { Metadata } from "next";
import "./globals.css";
import ProviderUsuario from "./Provider/ProviderUsuario";
import ProviderCarrito from "./Provider/ProviderCarrito";
import ProviderFavoritos from "./Provider/ProviderFavoritos";
import ProviderRentas from "./Provider/ProviderRentas";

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
                    <ProviderCarrito>
                        <ProviderFavoritos>
                            <ProviderRentas>
                                {children}
                            </ProviderRentas>
                        </ProviderFavoritos>
                    </ProviderCarrito>
                </ProviderUsuario>
            </body>
        </html>
    );
}