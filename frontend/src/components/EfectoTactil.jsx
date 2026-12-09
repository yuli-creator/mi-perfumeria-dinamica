
import { useEffect, useRef, useState } from "react";

const figuras = ["✩", "☽", "✧", "☾", "⋆", "✦", "☆"];

export default function EfectoTactil() {
  const [particulas, setParticulas] = useState([]);
  const contador = useRef(0);
  const ultimoMovimiento = useRef(0);
  const temporizadores = useRef([]);

  useEffect(() => {
    const crearFiguras = (evento) => {
      const ahora = Date.now();

      // Evitar demasiadas figuras al mover el puntero
      if (
        evento.type === "pointermove" &&
        ahora - ultimoMovimiento.current < 85
      ) {
        return;
      }

      ultimoMovimiento.current = ahora;

      const nuevas = Array.from({ length: 3 }, () => {
        contador.current += 1;

        const id = contador.current;

        const figura = {
          id,
          simbolo: figuras[
            Math.floor(Math.random() * figuras.length)
          ],
          x: evento.clientX + (Math.random() * 50 - 25),
          y: evento.clientY + (Math.random() * 50 - 25),
          dorada: Math.random() > 0.5,
          tamano: Math.random() * 12 + 16
        };

        const temporizador = setTimeout(() => {
          setParticulas((actuales) =>
            actuales.filter((p) => p.id !== id)
          );
        }, 950);

        temporizadores.current.push(temporizador);

        return figura;
      });

      setParticulas((actuales) => [...actuales, ...nuevas]);
    };

    const movimiento = (evento) => {
      if (evento.pointerType === "mouse" || evento.pointerType === "pen") {
        crearFiguras(evento);
      }
    };

    const toque = (evento) => {
      if (evento.pointerType === "touch" || evento.pointerType === "pen") {
        crearFiguras(evento);
      }
    };

    window.addEventListener("pointermove", movimiento);
    window.addEventListener("pointerdown", toque);

    return () => {
      window.removeEventListener("pointermove", movimiento);
      window.removeEventListener("pointerdown", toque);

      temporizadores.current.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="efecto-tactil">
      {particulas.map((particula) => (
        <span
          key={particula.id}
          className={`figura-tactil ${
            particula.dorada ? "figura-dorada" : "figura-lila"
          }`}
          style={{
            left: `${particula.x}px`,
            top: `${particula.y}px`,
            fontSize: `${particula.tamano}px`
          }}
        >
          {particula.simbolo}
        </span>
      ))}
    </div>
  );
}
