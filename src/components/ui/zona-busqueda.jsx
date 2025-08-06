import { useState } from "react";
import { BarraBusqueda } from "./barra-busqueda";
import { ListaCanciones } from "./lista-canciones";

function ZonaBusqueda({ setCancionSeleccionada }) {
  const [busqueda, setBusqueda] = useState("");

  const manejaBusqueda = (texto) => {
    setBusqueda(texto);
    console.log("Buscando", texto);
  };

  return (
    <>
      <div className="flex flex-row-reverse p-4">
        <BarraBusqueda onBuscar={manejaBusqueda} />
      </div>
      <ListaCanciones
        busqueda={busqueda}
        setCancionSeleccionada={setCancionSeleccionada}
      />
    </>
  );
}

export { ZonaBusqueda };
