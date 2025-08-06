import { Input } from "@/components/ui/input";
import { useState } from "react";

function BarraBusqueda({ onBuscar }) {
  const [texto, setTexto] = useState("");

  const manejarInput = (e) => {
    setTexto(e.target.value);
  };

  const manejarEnter = (e) => {
    if (e.key == "Enter") {
      onBuscar(texto);
    }
  };

  return (
    <Input
      className="w-[330px]"
      type="text"
      placeholder="¿Que desea escuchar?"
      value={texto}
      onChange={manejarInput}
      onKeyDown={manejarEnter}
    />
  );
}

export { BarraBusqueda };
