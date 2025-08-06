import { useEffect, useRef, useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";

function Reproductor({ cancion }) {
  const [nombre, setNombre] = useState("");
  const [autor, setAutor] = useState("");
  const [urlAudio, setUrlAudio] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progreso, setProgreso] = useState(0);

  const audioRef = useRef(null);

  useEffect(() => {
    if (!cancion) return;

    setNombre(cancion.nombre);
    setAutor(cancion.autor);

    const fetchAudio = async () => {
      try {
        const res = await fetch(
          `http://localhost:3000/canciones/${cancion.linkKey}/stream`
        );
        const data = await res.json();
        setUrlAudio(data.streamUrl);
      } catch (err) {
        console.error("Error al obtener la canción:", err);
      }
    };

    fetchAudio();
  }, [cancion]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const actualizarProgreso = () => {
      const porcentaje = (audio.currentTime / audio.duration) * 100;
      setProgreso(porcentaje || 0);
    };

    audio.addEventListener("timeupdate", actualizarProgreso);
    return () => audio.removeEventListener("timeupdate", actualizarProgreso);
  }, [urlAudio]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);

    audio.addEventListener("play", handlePlay);

    return () => {
      audio.removeEventListener("play", handlePlay);
    };
  }, [urlAudio]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }

    setIsPlaying(!isPlaying);
  };

  const cambiarProgreso = (nuevoValor) => {
    const audio = audioRef.current;
    if (!audio) return;

    const nuevoTiempo = (nuevoValor / 100) * audio.duration;
    audio.currentTime = nuevoTiempo;
    setProgreso(nuevoValor);
  };

  return (
    <>
      <div className="px-4 pt-4">
        <InfoDisplay nombre={nombre} autor={autor} />
      </div>
      <div className="place-content-between p-4">
        <BarraProgreso progreso={progreso} onChange={cambiarProgreso} />
      </div>
      <div className="grid grid-cols-3 p-4">
        <Controles isPlaying={isPlaying} onTogglePlay={togglePlay} />
      </div>
      {urlAudio && <audio src={urlAudio} ref={audioRef} autoPlay />}
    </>
  );
}

function InfoDisplay({ nombre, autor }) {
  return (
    <>
      {nombre && autor ? (
        <>
          {" "}
          <h4 className="text-lg font-semibold">{nombre}</h4>
          <p className="text-sm text-muted-foreground">{autor}</p>{" "}
        </>
      ) : (
        <>
          <Skeleton className="h-4 w-[250px]" />
          <div className="p-1"></div>
          <Skeleton className="h-3 w-[200px]" />
        </>
      )}
    </>
  );
}

function Controles({ isPlaying, onTogglePlay }) {
  return (
    <>
      <div className="flex justify-end">
        <Button className="w-12 h-12 !rounded-full">
          <SkipBack className="h-5 w-5 !text-white" />
        </Button>
      </div>
      <div className="flex justify-center">
        <Button className="w-12 h-12 !rounded-full" onClick={onTogglePlay}>
          {isPlaying ? (
            <Pause className="h-5 w-5 !text-white" />
          ) : (
            <Play className="h-5 w-5 !text-white" />
          )}
        </Button>
      </div>
      <div className="flex">
        <Button className="w-12 h-12 !rounded-full">
          <SkipForward className="h-5 w-5 !text-white" />
        </Button>
      </div>
    </>
  );
}

function BarraProgreso({ progreso, onChange }) {
  return (
    <>
      <Slider
        value={[progreso]}
        max={100}
        step={1}
        onValueChange={(val) => onChange(val[0])}
      />
    </>
  );
}

export { Reproductor };
