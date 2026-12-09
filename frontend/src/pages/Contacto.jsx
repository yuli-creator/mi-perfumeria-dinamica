
import { useState } from "react";

const tiendas = [
  {
    nombre: "DIOR",
    pagina: "⊰∙∘☽ AROMA DE LUNA ☾∘∙⊱",
    direccion: "Dior, San Luis Potosí - Santiago de Querétaro 12401, 76127 Santiago de Querétaro, Qro.",
    mapa:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d955604.1674329834!2d-100.4371845!3d20.6765438!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d35b3bbbdead6d%3A0x6c8f0cc08b671b43!2sDior!5e0!3m2!1ses-419!2smx!4v1796618462599!5m2!1ses-419!2smx",
    mapsUrl: "https://maps.app.goo.gl/u1QqT6SME9Pydk9TA",
  },
  {
    nombre: "VALENTINO",
    pagina: "⊰∙∘☽ AROMA DE LUNA ☾∘∙⊱",
    direccion: "Valentino, Anillo Perif. 4690, Jardines del Pedregal de San Ángel, Coyoacán, 04500 Ciudad de México, CDMX",
    mapa:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d30123.871472334322!2d-99.1895!3d19.3047959!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cdff7cdd6fa047%3A0xf28e393da43517dd!2sValentino%20El%20Palacio%20de%20Hierro%20Perisur!5e0!3m2!1ses-419!2smx!4v1796618487463!5m2!1ses-419!2smx",
    mapsUrl: "https://maps.app.goo.gl/haPXk7Hw5q7iWTNz9",
  },
  {
    nombre: "CHANEL",
    pagina: "⊰∙∘☽ AROMA DE LUNA ☾∘∙⊱",
    direccion: "CHANEL, Av. Capitán Carlos León S/N, México (Lic. Benito Juárez), Venustiano Carranza, 15620 Ciudad de México, CDMX",
    mapa:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d30102.0319615547!2d-99.0771158!3d19.4230323!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1fd007578de95%3A0xf7d4ba0cac2f0716!2sCHANEL!5e0!3m2!1ses-419!2smx!4v1796618510791!5m2!1ses-419!2smx",
    mapsUrl: "https://maps.app.goo.gl/cMcKyWCSuPKk4rew5",
  },
];

export default function Contacto() {
  const [enviado, setEnviado] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(false);
  const [tiendaSeleccionada, setTiendaSeleccionada] = useState(null);

  const enviarFormulario = async (e) => {
    e.preventDefault();

    setCargando(true);
    setError(false);
    setEnviado(false);

    const formulario = e.target;
    const datos = new FormData(formulario);

    try {
      const respuesta = await fetch(
        "https://formspree.io/f/mgavreed",
        {
          method: "POST",
          body: datos,
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (respuesta.ok) {
        setEnviado(true);
        formulario.reset();
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setCargando(false);
    }
  };

  return (
    <section id="contacto" className="seccion contacto">

      {/* ENCABEZADO */}
      <span className="subtitulo">ESTAMOS PARA TI</span>

      <h2>Contáctanos</h2>

      <p className="contacto-descripcion">
        Será un placer ayudarte a encontrar tu esencia ideal.
        Escríbenos y resolveremos tus dudas.
      </p>

      {/* FORMULARIO */}
      <div className="formulario-contacto">

        <div className="encabezado-formulario">
          <span className="adorno-formulario">✧</span>

          <span className="subtitulo">
            NOS ENCANTARÍA ESCUCHARTE
          </span>

          <h3>Hablemos de aromas</h3>

          <p>
            Estamos aquí para atenderte. Cuéntanos qué necesitas
            y con gusto te ayudaremos.
          </p>
        </div>

        <form onSubmit={enviarFormulario}>

          <div className="campos-contacto">

            <label>
              Nombre completo
              <input
                type="text"
                name="nombre"
                placeholder="Escribe tu nombre"
                required
              />
            </label>

            <label>
              Correo electrónico
              <input
                type="email"
                name="email"
                placeholder="ejemplo@correo.com"
                required
              />
            </label>

            <label className="campo-asunto">
              Asunto
              <input
                type="text"
                name="asunto"
                placeholder="¿Sobre qué deseas consultarnos?"
                required
              />
            </label>

            <label className="campo-mensaje">
              Tu mensaje
              <textarea
                name="mensaje"
                placeholder="Escribe aquí tu mensaje..."
                required
              />
            </label>

          </div>

          <button
            type="submit"
            className="btn-principal"
            disabled={cargando}
          >
            {cargando ? "Enviando..." : "Enviar mensaje ✦"}
          </button>

          {enviado && (
            <p className="mensaje-exito">
              ¡Tu mensaje fue enviado correctamente!
            </p>
          )}

          {error && (
            <p className="mensaje-error">
              No se pudo enviar el mensaje.
              Inténtalo nuevamente.
            </p>
          )}

        </form>

        <div className="pie-formulario">
          <span>✦</span>
          <p>
            AROMA DE LUNA · La esencia que te hace inolvidable
          </p>
          <span>✦</span>
        </div>

      </div>

      {/* SEPARADOR */}
      <div className="separador-ubicaciones"></div>

      {/* UBICACIONES */}
      <div className="ubicaciones-tiendas">

        <span className="subtitulo">ENCUÉNTRANOS</span>

        <h2>Nuestras ubicaciones</h2>

        <p className="ubicaciones-descripcion">
          Descubre dónde encontrar nuestras fragancias favoritas.
          Selecciona una tienda para consultar su ubicación y obtener indicaciones.
        </p>

        <div className="ubicaciones-grid">

          {tiendas.map((tienda) => (

            <article
              className={`ubicacion-tarjeta ${
                tiendaSeleccionada?.nombre === tienda.nombre
                  ? "ubicacion-activa"
                  : ""
              }`}
              key={tienda.nombre}
            >

              <div className="icono-tienda">✦</div>

              <h3>{tienda.nombre}</h3>

              <span className="ubicacion-pagina">
                {tienda.pagina}
              </span>

              <p>{tienda.direccion}</p>

              <button
                type="button"
                className="btn-ubicacion"
                onClick={() => setTiendaSeleccionada(tienda)}
              >
                {tiendaSeleccionada?.nombre === tienda.nombre
                  ? "Tienda seleccionada"
                  : "Elegir tienda"}
              </button>

            </article>

          ))}

        </div>

        {/* MAPA INTERACTIVO */}
        <div className="mapa-tiendas">

          <h3>
            {tiendaSeleccionada
              ? `Ubicación de ${tiendaSeleccionada.nombre}`
              : "Explora nuestras ubicaciones"}
          </h3>

          <p>
            {tiendaSeleccionada
              ? tiendaSeleccionada.direccion
              : "Selecciona una tienda para visualizar su ubicación en el mapa."}
          </p>

          {tiendaSeleccionada ? (

            <>
              <div className="mapa-marco">

                <iframe
                  title={`Mapa de ${tiendaSeleccionada.nombre}`}
                  src={tiendaSeleccionada.mapa}
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />

              </div>

              <a
                className="enlace-mapa"
                href={tiendaSeleccionada.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Cómo llegar en Google Maps ↗
              </a>
            </>

          ) : (

            <div className="mapa-vacio">
              <span>✧</span>
              <p>Tu próxima fragancia te espera.</p>
            </div>

          )}

        </div>

      </div>

    </section>
  );
}
