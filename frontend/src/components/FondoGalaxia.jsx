
import { useEffect, useState } from "react";

const simbolosInicio = [
  "✩", "☽", "✧", "☾", "⋆", "✦", "☆", "˚"
];

const simbolosDorado = [
  "✦", "✧", "⋆", "✴", "✩", "✵", "⁕",
  "✶", "˚", "✷", "·", "✹", "✺", "•",
  "✸", "✻", "✼", "⁎", "＊", "✢"
];

export default function FondoGalaxia({ tipo = "inicio" }) {
  const [elementos, setElementos] = useState([]);

  useEffect(() => {
    const esDorado = tipo === "dorado";
    const simbolos = esDorado ? simbolosDorado : simbolosInicio;

    // Cantidad de adornos por fondo
    const columnas = esDorado ? 18 : 10;
    const filas = esDorado ? 10 : 7;

    const nuevos = Array.from(
      { length: columnas * filas },
      (_, i) => {
        const columna = i % columnas;
        const fila = Math.floor(i / columnas);

        return {
          id: i,

          simbolo:
            simbolos[Math.floor(Math.random() * simbolos.length)],

          izquierda:
            columna * (100 / columnas) +
            Math.random() * (100 / columnas),

          arriba:
            fila * (100 / filas) +
            Math.random() * (100 / filas),

          // Inicio más grande, demás secciones más pequeños
          tamano: esDorado
            ? Math.random() * 7 + 10
            : Math.random() * 15 + 20,

          duracion: Math.random() * 10 + 12,

          retraso: Math.random() * -15,

          opacidad: Math.random() * 0.3 + 0.55
        };
      }
    );

    setElementos(nuevos);
  }, [tipo]);

  return (
    <div className={`fondo-galaxia-decoracion ${tipo}`}>
      {elementos.map((elemento) => (
        <span
          key={elemento.id}
          className="estrella-flotante"
          style={{
            left: `${elemento.izquierda}%`,
            top: `${elemento.arriba}%`,
            fontSize: `${elemento.tamano}px`,
            opacity: elemento.opacidad,
            animationDuration: `${elemento.duracion}s`,
            animationDelay: `${elemento.retraso}s`
          }}
        >
          {elemento.simbolo}
        </span>
      ))}
    </div>
  );
}
