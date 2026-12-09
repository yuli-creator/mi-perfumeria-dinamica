
import { useState, useRef, useEffect } from "react";

export default function Header({
  seccionActiva,
  cambiarSeccion
}) {
  const [menuMovil, setMenuMovil] = useState(false);
  const [reproductorAbierto, setReproductorAbierto] = useState(false);
  const [musicaActiva, setMusicaActiva] = useState(false);
  const [cancionActual, setCancionActual] = useState(0);

  const audioRef = useRef(null);
  const reproducirAlCambiar = useRef(false);

  const canciones = [
    { archivo: "/audio/1.mp3", simbolo: "⋆˙⟡♡" },
    { archivo: "/audio/2.mp3", simbolo: "✩‧₊˚" },
    { archivo: "/audio/3.mp3", simbolo: "₊˚⊹♡" },
    { archivo: "/audio/4.mp3", simbolo: "⋆｡°✩" },
  ];

  const enlaces = [
    ["Inicio", "#inicio"],
    ["Sobre nosotros", "#nosotros"],
    ["Misión y visión", "#mision-vision"],
    ["Servicios", "#servicios"],
    ["Productos", "#productos"],
    ["Clientes", "#clientes"],
    ["Galería", "#galeria"],
    ["Testimonios", "#testimonios"],
    ["Contacto", "#contacto"],
    ["Administración", "#administracion"],
  ];

  const seleccionarSeccion = (e, ancla) => {
    e.preventDefault();

    const id = ancla.replace("#", "");

    cambiarSeccion(id);
    setMenuMovil(false);

    if (window.location.hash !== ancla) {
      window.history.pushState(null, "", ancla);
    }
  };

  // Reproducir una canción
  const reproducirCancion = async (indice) => {
    if (!audioRef.current) return;

    audioRef.current.pause();

    setCancionActual(indice);
    reproducirAlCambiar.current = true;
  };

  // Detectar cambio de canción
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    if (reproducirAlCambiar.current) {
      reproducirAlCambiar.current = false;
      audio.load();

      audio.play().catch((error) => {
        setMusicaActiva(false);
        console.error("No se pudo reproducir el audio:", error);
      });
    }
  }, [cancionActual]);

  // Reproducir o pausar
  const controlarMusica = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        setMusicaActiva(false);
        console.error("No se pudo reproducir el audio:", error);
      }
    } else {
      audio.pause();
    }
  };

  // Siguiente o anterior
  const cambiarCancion = (direccion) => {
    const nuevaCancion =
      (cancionActual + direccion + canciones.length) %
      canciones.length;

    reproducirCancion(nuevaCancion);
  };

  // Cuando termina una canción
  const siguienteAutomatica = () => {
    cambiarCancion(1);
  };

  return (
    <header className="header">

      {/* LOGO */}
      <a
        className="logo"
        href="#inicio"
        aria-label="Aroma de Luna, inicio"
        onClick={(e) => seleccionarSeccion(e, "#inicio")}
      >
        <span className="logo-imagen">
          <img src="/imagenes/logo.png" alt="Aroma de Luna" />
        </span>

        <span>AROMA DE LUNA</span>
      </a>

      {/* MENÚ MÓVIL */}
      <button
        className="menu-btn"
        type="button"
        aria-label={menuMovil ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuMovil}
        onClick={() => setMenuMovil(!menuMovil)}
      >
        {menuMovil ? "×" : "☰"}
      </button>

      {/* ENLACES */}
      <nav className={menuMovil ? "nav activo" : "nav"}>
        {enlaces.map(([nombre, ancla]) => (
          <a
            key={ancla}
            href={ancla}
            className={
              seccionActiva === ancla.replace("#", "")
                ? "activo"
                : ""
            }
            onClick={(e) => seleccionarSeccion(e, ancla)}
          >
            {nombre}
          </a>
        ))}
      </nav>

      {/* REPRODUCTOR */}
      <div className="contenedor-reproductor">

        <button
          className={`boton-musica ${reproductorAbierto ? "activo" : ""}`}
          type="button"
          onClick={() => setReproductorAbierto(!reproductorAbierto)}
          aria-expanded={reproductorAbierto}
          aria-label="Abrir reproductor musical"
        >
          ♫
        </button>

        <div
          className={`panel-musica ${
            reproductorAbierto ? "panel-visible" : ""
          }`}
        >
          <div className="titulo-musica">
            <span>˚˖𓍢ִ໋⋆｡°✩ YCC ✩°｡⋆˖𓍢ִ໋˚</span>

            <button
              type="button"
              onClick={() => setReproductorAbierto(false)}
              aria-label="Cerrar reproductor"
            >
              ×
            </button>
          </div>

          {/* LISTA DE CANCIONES */}
          <div className="lista-canciones">
            {canciones.map((cancion, indice) => (
              <button
                key={cancion.archivo}
                type="button"
                className={`pista-musical ${
                  cancionActual === indice && musicaActiva
                    ? "pista-activa"
                    : ""
                }`}
                onClick={() => reproducirCancion(indice)}
                aria-label={`Reproducir pista ${indice + 1}`}
              >
                <span className="simbolo-pista">
                  {cancion.simbolo}
                </span>

                <span className="numero-pista">
                  0{indice + 1}
                </span>

                <span className="icono-pista">
                  {cancionActual === indice && musicaActiva
                    ? "Ⅱ"
                    : "▷"}
                </span>
              </button>
            ))}
          </div>

          {/* CONTROLES */}
          <div className="controles-musica">
            <button
              type="button"
              onClick={() => cambiarCancion(-1)}
              aria-label="Canción anterior"
            >
              |◀
            </button>

            <button
              type="button"
              className="boton-play"
              onClick={controlarMusica}
              aria-label={musicaActiva ? "Pausar" : "Reproducir"}
            >
              {musicaActiva ? "Ⅱ" : "▶"}
            </button>

            <button
              type="button"
              onClick={() => cambiarCancion(1)}
              aria-label="Canción siguiente"
            >
              ▶|
            </button>
          </div>

          <p className="frase-musica">
            ✩ La música que te acompaña ✩
          </p>
        </div>
      </div>

      {/* ARCHIVO DE AUDIO */}
      <audio
        ref={audioRef}
        src={canciones[cancionActual].archivo}
        onPlay={() => setMusicaActiva(true)}
        onPause={() => setMusicaActiva(false)}
        onEnded={siguienteAutomatica}
      />

    </header>
  );
}
