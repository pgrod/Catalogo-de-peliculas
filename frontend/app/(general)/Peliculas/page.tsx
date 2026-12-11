import BuscadorPelicula from "../../Components/BuscadorPelicula";
import PeliculaComponent from "../../Components/PeliculaComponent";
import DetallePelicula from "../../Components/DetallePelicula";

export default function PeliculasPage() {
    return (
        <div className="min-h-screen bg-[#141414] text-white p-8">
            <h1 className="text-4xl font-bold text-red-600 mb-2">
                Catálogo de películas
            </h1>

            <BuscadorPelicula />
            <DetallePelicula />
            <PeliculaComponent />
        </div>
    );
}