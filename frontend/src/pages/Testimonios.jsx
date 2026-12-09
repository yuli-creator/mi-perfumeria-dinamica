const testimonios = [
  {
    texto: "Me ayudaron a encontrar mi perfume ideal, huele a mí y me siento super segura cuando lo uso. Los recomiendo muchísimo.",
    cliente: "❣ ♥ Mariana Lòpez Gracìa ♥ ❣",
  },
  {
    texto: "Buscaba un regalo para mi esposa y me asesoraron super bien. Le encantó, el detalle venía hermoso y listo para regalar.",
    cliente: "❣ ♥ Angel Negrete Carpio ♥ ❣",
  },
  {
    texto: "La atención es de lo mejor, me explicaron todo con paciencia y encontré una fragancia que no cambio por nada. Se volvió mi favorita.",
    cliente: "❣ ♥ Erick Cerezo Contreras ♥ ❣",
  },
];

const casosExito = [
  {
    numero: "༺♡༻ 01 ༺♡༻",
    titulo: "꧁♡꧂ La fragancia ideal",
    descripcion:
      "Fernanda necesitaba un perfume para una ocasión muy importante y quería que fuera inolvidable. Le mostramos fragancias elegantes y duraderas hasta encontrar la indicada. Se sintió hermosa y segura, y su perfume se volvió parte de su recuerdo.",
  },
  {
    numero: "༺❀༻ 02 ༺❀༻",
    titulo: "꧁❀꧂ Un regalo especial",
    descripcion:
      "Joel quería sorprender a su esposa pero no sabía qué elegir. Le ayudamos a elegir según su personalidad y preparamos un regalo listo y hermoso. A su esposa le encantó, y ahora Joel nos recomienda con todos sus amigos.",
  },
  {
    numero: "༺☾༻ 03 ༺☽༻",
    titulo: "꧁☾꧂ Una nueva experiencia",
    descripcion:
      "Carmen llegó sin saber qué perfume elegir, siempre usaba el mismo y ya no le gustaba. La asesoramos, probó varias opciones y encontró su fragancia ideal. Hoy es su aroma de siempre, se siente segura y recibe muchos cumplidos.",
  },
];

export default function Testimonios() {
  return (
    <section id="testimonios" className="seccion testimonios">

      {/* ENCABEZADO */}
      <span className="subtitulo">EXPERIENCIAS</span>
      <h2>Lo que dicen nuestros clientes</h2>

      <p className="testimonios-descripcion">
        Cada experiencia refleja nuestra pasión por los aromas
        y la atención personalizada.
      </p>

      {/* TESTIMONIOS */}
      <div className="testimonios-grid">
        {testimonios.map((item, index) => (
          <article className="testimonio-tarjeta" key={index}>
            <div className="estrellas">︵‿୨★★★★★୧‿︵</div>

            <p>"{item.texto}"</p>

            <h3>{item.cliente}</h3>
          </article>
        ))}
      </div>

      {/* DIVISIÓN */}
      <div className="separador-testimonios"></div>

      {/* CASOS DE ÉXITO */}
      <div className="casos-exito">

        <span className="subtitulo">NUESTRAS EXPERIENCIAS</span>

        <h2>Casos de éxito</h2>

        <p className="casos-descripcion">
          Cada caso es una persona que llegó buscando un aroma y se fue con mucho más: confianza, recuerdos y su esencia.
        </p>

        <div className="casos-grid">
          {casosExito.map((caso) => (
            <article className="caso-tarjeta" key={caso.numero}>

              <span className="caso-numero">
                {caso.numero}
              </span>

              <h3>{caso.titulo}</h3>

              <p>{caso.descripcion}</p>

            </article>
          ))}
        </div>

      </div>

    </section>
  );
}