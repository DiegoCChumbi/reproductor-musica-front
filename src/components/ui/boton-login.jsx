import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function BotonLogin() {
  const [usuario, setUsuario] = useState("");
  const [contrasenha, setContrasenha] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  //const closeRef = useRef(null);

  const manejarSubmit = (e) => {
    e.preventDefault();

    if (usuario === "admin" && contrasenha === "admin") {
      setError("");
      //closeRef.current?.click();
      navigate("/admin");
    } else {
      setError("Usuario o contraseña incorrectos");
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Iniciar Sesion</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <div>
          <form onSubmit={manejarSubmit}>
            <DialogHeader>
              <DialogTitle>Iniciar Sesion</DialogTitle>
              <DialogDescription className="pb-2">
                Ingrese con su cuenta
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-3">
                <Label htmlFor="usuario-1">Usuario</Label>
                <Input
                  id="usuario"
                  value={usuario}
                  onChange={(e) => setUsuario(e.target.value)}
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="contrasenha-1">Contraseña</Label>
                <Input
                  id="contrasenha"
                  type="password"
                  value={contrasenha}
                  onChange={(e) => setContrasenha(e.target.value)}
                />
              </div>
              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}
            </div>
            <DialogFooter className="pt-2">
              <DialogClose asChild>
                <Button variant="outline" className="text-white">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit" className="text-white">
                Aceptar
              </Button>
            </DialogFooter>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export { BotonLogin };
