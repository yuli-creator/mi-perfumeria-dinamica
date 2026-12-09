
const redes = [
  {
    nombre: "Instagram",
    url: "https://www.instagram.com/diorbeauty",
    icono: "/imagenes/15.png",
  },
  {
    nombre: "Facebook",
    url: "https://www.facebook.com/CHANEL",
    icono: "/imagenes/16.png",
  },
 {
  nombre: "YouTube",
  url: "https://www.youtube.com/@valentino.beauty",
  icono: "/imagenes/17.png"
}
];

const enlacesExternos = [
  {
    nombre: "DIOR",
    url: "https://www.google.com/goto?url=CAESXAHEIkXX6oyngB2B7C-8Um3MlQEu_BUaYu2C2gPpqPxQn9bcbXN6RtMild42-9p3o_T-KK1TF5SoV0zEyPvM-82wxGWmKCwXmYV8kqlQyoxNhGeSsKXrhey2WJnW&gsessionid=GiSR1szhTXbJO3lucmILqK2vZlGwQfzoIRsXk4oM-E73JN1GRMDOGQ",
  },
  {
    nombre: "VALENTINO",
    url: "https://www.google.com/goto?url=CAESawHEIkXXs-RDOqy-yFoFbxF6moCNJZnQgmxUmwyWse4Ja8oHMiBuQryS6mkZ_ER70ajzQ6uIEc3wtOgRjSu2LI0ivY7O8aqDN1h9SOgnvXEP2_H2F0KtIYwoSsDFglLqghsY-YRHRyb5bBfC&gsessionid=LgLLs4dGNW0USUbtgFTlgrZxupBOiTwIwq7sWCffLu9Z70WGKisw2A",
  },
  {
    nombre: "CHANEL",
    url: "https://www.chanel.com/mx/tratamiento/n1-de-chanel/c/6x2x31/",
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-principal">

        <div className="footer-identidad">
          <img src="/imagenes/logo.png" alt="Aroma de Luna" />
          <h2>AROMA DE LUNA</h2>
          <p>La esencia que te hace inolvidable.</p>
        </div>

        <div className="footer-redes">
          <h3>Síguenos en nuestras redes</h3>

          <div className="footer-iconos-redes">
            {redes.map((red) => (
              <a
                key={red.nombre}
                href={red.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={red.nombre}
                title={red.nombre}
              >
                <img src={red.icono} alt={red.nombre} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-legal">
          <h3>Información legal</h3>

          <a href="#aviso-privacidad">
            Aviso de privacidad
          </a>

          <a href="#terminos-condiciones">
            Términos y condiciones
          </a>

          {enlacesExternos.map((enlace) => (
            <a
              key={enlace.nombre}
              href={enlace.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {enlace.nombre}
            </a>
          ))}
        </div>

      </div>

      <div className="footer-final">
        <p>
          © {new Date().getFullYear()} Aroma de Luna.
          Todos los derechos reservados.
        </p>

        <p>꧁༺✦☽ Creadora y Diseñadora Yuliana Catarino Contreras ☾✦༻꧂</p>
      </div>
    </footer>
  );
}
