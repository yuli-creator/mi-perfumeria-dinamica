
const servicios = [
  {
    icono: "✦",
    titulo: "⋆｡°✩ ☽ Tu Aroma ☾ ✩°｡⋆",
    descripcion: "Te ayudamos a encontrar tu fragancia ideal. Te escuchamos, te asesoramos y te recomendamos ese aroma que va con tu personalidad, tu estilo y tu momento."
    
  },
  {
    icono: "♡",
    titulo: "⋆｡°✩ ☽ Para Regalar ☾ ✩°｡⋆",
    descripcion: "Encuentra el detalle perfecto para alguien especial. Perfumes con presentaciones bonitas y listas para regalar, para que tu detalle se convierta en un regalo inolvidable."
  },
  {
    icono: "❀",
    titulo: "⋆｡°✩ ☽ Exclusivos ☾ ✩°｡⋆",
    descripcion: "Descubre aromas para cada ocasión. Fragancias únicas, elegantes y con carácter, para el día, la noche, una cita, una fiesta o simplemente para sentirte tú."
  }
];

export default function Servicios() {
  return (
    <section id="servicios" className="seccion servicios">

      <span className="subtitulo">LO QUE OFRECEMOS</span>
      <h2>Nuestros servicios</h2>

      <div className="tarjetas-servicios">
        {servicios.map((servicio) => (
          <article
            className="tarjeta-servicio"
            key={servicio.titulo}
          >
            <span className="icono-servicio">
              {servicio.icono}
            </span>

            <h3>{servicio.titulo}</h3>

            <p>{servicio.descripcion}</p>
          </article>
        ))}
      </div>

      {/* HORARIOS DE ATENCIÓN */}
      <div className="horarios-servicios">

        <span className="subtitulo">
          ESTAMOS PARA TI
        </span>

        <h3>Horarios de atención</h3>

        <table className="tabla-servicios">

          <thead>
            <tr>
              <th>Día</th>
              <th>Horario</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Lunes</td>
              <td>10:00 a.m. - 6:00 p.m.</td>
            </tr>

            <tr>
              <td>Martes</td>
              <td>10:00 a.m. - 7:00 p.m.</td>
            </tr>

            <tr>
              <td>Miércoles</td>
              <td>10:00 a.m. - 6:00 p.m.</td>
            </tr>

            <tr>
              <td>Jueves</td>
              <td>11:00 a.m. - 7:00 p.m.</td>
            </tr>

            <tr>
              <td>Viernes</td>
              <td>10:00 a.m. - 8:00 p.m.</td>
            </tr>

            <tr>
              <td>Sábado</td>
              <td>11:00 a.m. - 8:00 p.m.</td>
            </tr>

            <tr>
              <td>Domingo</td>
              <td>12:00 p.m. - 5:00 p.m.</td>
            </tr>
          </tbody>

        </table>
      </div>

    </section>
  );
}
