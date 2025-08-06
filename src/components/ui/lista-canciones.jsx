import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useState } from "react";
import { Play } from "lucide-react";

function ListaCanciones({ busqueda, setCancionSeleccionada }) {
  const [canciones, setCanciones] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCanciones() {
      setLoading(true);
      try {
        const endpoint =
          busqueda.trim() === ""
            ? "http://localhost:3000/canciones"
            : `http://localhost:3000/canciones/buscar?nombre=${encodeURIComponent(
                busqueda
              )}`;
        const res = await fetch(endpoint);
        const data = await res.json();
        setCanciones(data);
      } catch (err) {
        console.error("Error al obtener canciones:", err);
        setCanciones([]);
      } finally {
        setLoading(false);
      }
    }

    fetchCanciones();
  }, [busqueda]);

  return (
    <>
      <div className="flex flex-row-reverse ">
        <h4 className="px-4 font-semibold py-2 w-[350px] border rounded-md">
          Lista de canciones
        </h4>
      </div>
      <div className="flex flex-row-reverse overflow-y-auto">
        <ScrollArea className="w-[350px] rounded-md border max-h-fit">
          {loading ? (
            // Muestra skeletons mientras carga
            <div className="p-3">
              {[...Array(5)].map((_, index) => (
                <div key={index} className="space-y-2 p-4">
                  <Skeleton className="h-4 w-[250px]" />
                  <Skeleton className="h-4 w-[200px]" />
                </div>
              ))}
            </div>
          ) : (
            // Muestra las canciones cuando ya se cargaron
            <div className="p-3 space-y-2">
              {canciones.length === 0 ? (
                <p className="text-sm text-gray-500">
                  No se encontraron canciones.
                </p>
              ) : (
                canciones.map((cancion, index) => (
                  <div
                    key={index}
                    className="flex rounded-md p-2 hover:bg-stone-800 transition-colors duration-200"
                  >
                    <div className="flex flex-col flex-grow">
                      <p className="font-semibold">{cancion.nombre}</p>
                      <p className="text-sm text-gray-600">{cancion.autor}</p>
                    </div>
                    <div className="flex">
                      <button
                        className="text-white px-4 py-2 !rounded-full shadow"
                        onClick={() => setCancionSeleccionada(cancion)}
                      >
                        ▶
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </ScrollArea>
      </div>
    </>
  );
}

export { ListaCanciones };
