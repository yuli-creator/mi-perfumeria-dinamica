
import { useState } from "react";
import { createPortal } from "react-dom";


const imagenes = [
  "/imagenes/3.png",
  "/imagenes/4.png",
  "/imagenes/5.png",
  "/imagenes/6.png",
  "/imagenes/7.png",
  "/imagenes/8.png",
  "/imagenes/9.png",
  "/imagenes/10.png",
  "/imagenes/11.png",
  "/imagenes/12.png",
  "/imagenes/13.png",
  "/imagenes/14.png",
  "/imagenes/18.png",
  "/imagenes/19.png",
  "/imagenes/20.png",
  "/imagenes/21.png",
];

export default function Galeria() {
  const [imagenActiva, setImagenActiva] = useState(null);

  return (
    <section id="galeria" className="seccion galeria-seccion">

      <span className="subtitulo">NUESTRO UNIVERSO</span>
      <h2>Fragancias Lunares</h2>
      <p>Un vistazo a nuestro universo de fragancias.Cada perfume 
        tiene su propia  historia, su propio carácter y su propia
        magia, aqui te mostramos un pedacito de lo que compartimos
        con amor en Aroma de </p>

      {/* GALERÍA DE IMÁGENES */}

      <div className="galeria-grid">
        {imagenes.map((imagen, index) => (
          <button
            type="button"
            className="galeria-marco"
            key={imagen}
            onClick={() => setImagenActiva(imagen)}
            aria-label={`Ampliar imagen ${index + 1}`}
          >
            <img
              src={imagen}
              alt={`Imagen de nuestra perfumería ${index + 1}`}
            />
          </button>
        ))}
      </div>

      {/* MINI PORTAFOLIO */}

      <div className="mini-portafolio">

        <span className="subtitulo">CONOCE NUESTRO TRABAJO</span>
        <h2>Nuestro portafolio</h2>

        <p className="portafolio-descripcion">
          Un vistaso a nuestro trabajo y las fragancias 
          que más nos enamoran.
          Cada foto es una historia, un aroma y un momento especial 
          que compartimos con nuestros clientes.
        </p>

        <div className="portafolio-grid">

          <article className="portafolio-tarjeta">
            <div className="portafolio-imagen">
              <img
                src="/imagenes/31.png"
                alt="Fragancias exclusivas"
              />
            </div>

            <div className="portafolio-info">
              <span>✦</span>
              <h3>❀˖° Colecciones °˖❀</h3>
              <p>
                Nuestras colecciones favoritas, 
                con aromas para cada personalidad
                y cada momento.
              </p>
            </div>
          </article>

          <article className="portafolio-tarjeta">
            <div className="portafolio-imagen">
              <img
                src="/imagenes/32.png"
                alt="Asesoría personalizada"
              />
            </div>

            <div className="portafolio-info">
              <span>♡</span>
              <h3>❀˖° Favoritos °˖❀</h3>
              <p>
                Los perfumes que más eligen
                nuestros clientes y que nunca
                pasan de moda.
              </p>
            </div>
          </article>

          <article className="portafolio-tarjeta">
            <div className="portafolio-imagen">
              <img
                src="/imagenes/33.png"
                alt="Regalos especiales"
              />
            </div>

            <div className="portafolio-info">
              <span>❀</span>
              <h3>❀˖° Ediciones °˖❀</h3>
              <p>
                Aromas especiales para ocasiones 
                que merecen recordarse.
              </p>
            </div>
          </article>

        </div>
      </div>

      {/* VISOR DE IMÁGENES AMPLIADAS */}


{imagenActiva && createPortal(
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
      src={imagenActiva}
      alt="Imagen ampliada de la galería"
      onClick={(evento) => evento.stopPropagation()}
    />
  </div>,
  document.body
)}

      {/* VIDEOS DE YOUTUBE */}

      <div className="videos-youtube">

        <span className="subtitulo">MÍRANOS</span>
        <h2>Videos de nuestra perfumería</h2>

        <div className="videos-grid">

          {/* PRIMER VIDEO */}

          <article className="video-tarjeta">
            <h3>꧁༒☬ Fragancia ☬༒꧂</h3>

            <div className="video-marco">
              <iframe
                width="560"
                height="315"
                src="https://www.youtube-nocookie.com/embed/icDbVqRV-D8"
                title="Video de nuestra perfumería 1"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </article>

          {/* SEGUNDO VIDEO */}

          <article className="video-tarjeta">
            <h3>꧁༒☬ Elegancia ☬༒꧂</h3>

            <div className="video-marco">
              <iframe
                width="560"
                height="315"
                src="https://www.youtube-nocookie.com/embed/zhdZcBsa-dk"
                title="Video de nuestra perfumería 2"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </article>

          {/* TERCER VIDEO CENTRADO */}

          <article className="video-tarjeta video-tarjeta-centrada">
            <h3>꧁༒☬ Delicadeza ☬༒꧂</h3>

            <div className="video-marco">
              <iframe
                width="560"
                height="315"
                src="https://www.youtube-nocookie.com/embed/kcsjGV3PFqQ"
                title="Video de nuestra perfumería 3"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </article>

        </div>
      </div>

    </section>
  );
}
