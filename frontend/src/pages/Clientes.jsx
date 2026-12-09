export default function Clientes() {
  return (
    <div className="clientes-contenedor">

      {/* SECCIÓN DE CLIENTES */}
      <section id="clientes" className="seccion">
        <h2>Nuestros clientes</h2>

        <p>
          Cada persona que nos elige es parte de nuestra
          historia. Gracias por dejar que su aroma sea 
          parte de su esencia.
        </p>

        <div className="tarjetas">
          <article className="tarjeta">
            <h3>˗ˏˋ ☾ ˎˊ˗ Calidad ˗ˏˋ ☽ ˎˊ˗</h3>
            <p>Aromas seleccionados con amor y con cuidado.</p>
          </article>

          <article className="tarjeta">
            <h3>˗ˏˋ ☾ ˎˊ˗ Confianza ˗ˏˋ ☽ ˎˊ˗</h3>
            <p>Aquí siempre vas a ser bien atendido.</p>
          </article>
        </div>
      </section>

      {/* SECCIÓN DE ALIADOS */}
      <section id="aliados" className="seccion">
        <h2>Nuestros aliados</h2>

        <p>
          Caminamos junto a marcas y proveedores 
          que creen en lo mismo que nosotros: la magia 
          de un buen perfume.
        </p>

        <div className="tarjetas">
          <article className="tarjeta">
            <h3>⋆｡°✩ ꩜ Marcas ꩜ ✩°｡⋆</h3>
            <p>Fragancias que dejan huella y enamoran.</p>
          </article>

          <article className="tarjeta">
            <h3>⋆｡°✩ ꩜ Proveedores ꩜ ✩°｡⋆</h3>
            <p>Con quienes hacemos magia posible.</p>
          </article>
        </div>
      </section>

    </div>
  );
}