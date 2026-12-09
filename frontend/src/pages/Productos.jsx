
const perfumes = [
  {
    nombre: "Dior Sauvage Eau de Parfum",
    precio: "$3,760",
    descripcion: "Bergamota de Calabria y vainilla de Ppúa Nueva Guinea.",
    imagen: "/imagenes/22.png"
  },
  {
    nombre: "Miss Dior Eau de Parfum",
    precio: "4,020",
    descripcion: "Rosa centifolia, lirios de los valles, peonia, vainilla, haba tonka y sándalo.",
    imagen: "/imagenes/23.png"
  },
  {
    nombre: "Dior J´adore Eau de Parfum",
    precio: "$4,020",
    descripcion: "Ylang-ylang, rosa damascena y jazmín grandiflorum.",
    imagen: "/imagenes/25.png"
  },
   {
    nombre: "Chanel Coco Mademoisellr Eau de Parfum",
    precio: "$3,950",
    descripcion: "Naranja fresca, jazmin,rosa, pachulí y vetiver.",
    imagen: "/imagenes/24.png"
  },
   {
    nombre: "Bleu de Chanel Eau de Parfum",
    precio: "$3,650",
    descripcion: "Notas cítricas, cedro seco, ámbar y sándalo de Nueva Caledonia.",
    imagen: "/imagenes/26.png"
  },
   {
    nombre: "Chanel N°5 Eau de Perfum",
    precio: "$3,950",
    descripcion: "Rosa de mayo, jazmín, aldehídos, cítricos y vainilla suave.",
    imagen: "/imagenes/27.png"
  },
   {
    nombre: "Valentino Donna Born in Roma Eau de Parfum",
    precio: "$4,100",
    descripcion: "Jazmín sambac, cashmeran y vainilla Bourbon.",
    imagen: "/imagenes/28.png"
  },
   {
    nombre: "Valentino Uomo Born In Roma Intense Eau de Perfum",
    precio: "$3,990",
    descripcion: "Vainilla intensa, lavanda y vetiver ahumado.",
    imagen: "/imagenes/29.png"
  },
   {
    nombre: "Valentino Voce Viva Eau de Parfum",
    precio: "$3,840",
    descripcion: "Bergamota, mandarina, flor de azahar, gardenia dorada, musgo y vainilla.",
    imagen: "/imagenes/30.png"
  }
];

export default function Productos() {
  return (
    <section id="productos" className="seccion productos">

      <div className="productos-contenedor">

        <span className="subtitulo">
          ✧ NUESTRA COLECCIÓN ✧
        </span>

        <h2>Perfumes destacados</h2>

        <p className="productos-descripcion">
          Descubre fragancias únicas que reflejan
          elegancia, personalidad y distinción.
        </p>

        <div className="productos-grid">

          {perfumes.map((perfume) => (
            <article className="producto" key={perfume.nombre}>

              <div className="producto-imagen">
                <img
                  src={perfume.imagen}
                  alt={perfume.nombre}
                />

                <span className="producto-etiqueta">
                  ✧ ESPECIAL ✧
                </span>
              </div>

              <div className="producto-info">

                <span className="producto-detalle">
                  AROMA DE LUNA
                </span>

                <h3>{perfume.nombre}</h3>

                <p>{perfume.descripcion}</p>

                <div className="producto-pie">
                  <strong>{perfume.precio}</strong>
                  <span className="producto-adorno">✦</span>
                </div>

              </div>

            </article>
          ))}

        </div>

        <div className="productos-frase">
        </div>

      </div>

    </section>
  );
}
