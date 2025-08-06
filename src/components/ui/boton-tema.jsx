import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./button";

function Boton_tema() {
  const [modoOscuro, setModoOscuro] = useState(false);

  useEffect(() => {
    setModoOscuro(document.documentElement.classList.contains("dark"));
  }, []);

  const alternarTema = () => {
    const nuevoModo = !modoOscuro;
    document.documentElement.classList.toggle("dark", nuevoModo);
    setModoOscuro(nuevoModo);
  };

  return (
    <Button onClick={alternarTema} className="w-9 h-9 rounded">
      {modoOscuro ? (
        <Sun size={15} className="!text-white" />
      ) : (
        <Moon size={15} className="!text-white" />
      )}
    </Button>
  );
}

export { Boton_tema };
