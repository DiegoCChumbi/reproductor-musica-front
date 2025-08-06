import { Boton_tema } from "@/components/ui/boton-tema";
import { Navegacion } from "@/components/ui/navegacion";
import { Reproductor } from "@/components/ui/reproductor";
import { ZonaBusqueda } from "@/components/ui/zona-busqueda";
import { useState } from "react";
import { BotonLogin } from "@/components/ui/boton-login";

function P_Reproductor() {
  const [cancionSeleccionada, setCancionSeleccionada] = useState(null);

  return (
    <div className="flex w-screen h-screen">
      <div className="flex basis-1/3 p-4 !text-white">
        <div className="pr-4 ">
          <BotonLogin />
        </div>
        <div>
          <Boton_tema></Boton_tema>
        </div>
      </div>
      <div className="basis-1/3 place-content-center flex flex-col">
        <div className="flex justify-center h-1/12 p-4">
          <Navegacion></Navegacion>
        </div>
        <div className="h-11/12 pt-95">
          <Reproductor cancion={cancionSeleccionada} />
        </div>
      </div>
      <div className="flex flex-col basis-1/3 h-screen">
        <ZonaBusqueda setCancionSeleccionada={setCancionSeleccionada} />
      </div>
    </div>
  );
}

export { P_Reproductor };
