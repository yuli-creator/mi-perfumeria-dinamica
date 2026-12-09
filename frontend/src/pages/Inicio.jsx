
import { useState } from "react";
import FondoGalaxia from "../components/FondoGalaxia";

export default function Inicio() {
  const [imagenActiva, setImagenActiva] = useState(null);

  const circuitos = [
    {
      id: 1,
      imagen: "/imagenes/logo.png",
      descripcion: "Logotipo principal",
      clase: "circuito-principal"
    },
    {
      id: 2,
      imagen: "/imagenes/1.png",
      descripcion: "Imagen secundaria",
      clase: "circuito-secundario circuito-dos"
    },
    {
      id: 3,
      imagen: "/imagenes/2.png",
      descripcion: "Imagen adicional",
      clase: "circuito-secundario circuito-tres"
    }
  ];

  return (
    <section id="inicio" className="inicio">

      {/* FONDO ANIMADO DE INICIO */}
      <FondoGalaxia />

      <div className="inicio-contenido">
        <div className="texto-inicio">
          <span className="subtitulo-inicio">
            ✩ EL ARTE DE DEJAR UNA HUELLA INOLVIDABLE ✩
          </span>

          <h1>
            Tu presencia,<span>tu perfume.</span>
          </h1>

          <p>
            En Aroma de Luna seleccionamos fragancias únicas creadas
            para despertar tus sentidos, envolver tus mejores eventos
            y reflejar tu verdadera esencia en cada paso que das.
          </p>

          <a href="#productos" className="btn-principal">
            ˚˖𓍢ִ໋❀ Ver colección ❀˖𓍢ִ໋˚
          </a>
        </div>

        <div className="circuitos-contenedor">
          {circuitos.map((circuito) => (
            <button
              type="button"
              key={circuito.id}
              className={`circuito ${circuito.clase}`}
              onClick={() => setImagenActiva(circuito)}
              aria-label={`Ampliar ${circuito.descripcion}`}
            >
              <span className="circuito-anillo">
                <img
                  src={circuito.imagen}
                  alt={circuito.descripcion}
                />
              </span>
            </button>
          ))}
        </div>
      </div>

      {imagenActiva && (
        <div
          className="visor-imagen"
          onClick={() => setImagenActiva(null)}
        >
          <button
            type="button"
            className="cerrar-imagen"
            onClick={() => setImagenActiva(null)}
            aria-label="Cerrar imagen"
          >
            ×
          </button>

          <img
            src={imagenActiva.imagen}
            alt={imagenActiva.descripcion}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

    </section>
  );
}
