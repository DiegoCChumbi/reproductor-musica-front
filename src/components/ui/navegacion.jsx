import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

function Navegacion() {
  return (
    <ToggleGroup type="single">
      <ToggleGroupItem value="Escucha" className="!rounded-none !rounded-l-lg">
        <h4 className="!text-white">Escucha</h4>
      </ToggleGroupItem>
      <ToggleGroupItem value="Descubre" className="!rounded-none !rounded-r-lg">
        <h4 className="!text-white">Descubre</h4>
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

export { Navegacion };
