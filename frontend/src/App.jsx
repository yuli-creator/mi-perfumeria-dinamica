
import { useEffect, useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import FondoGalaxia from "./components/FondoGalaxia";
import EfectoTactil from "./components/EfectoTactil";

import Inicio from "./pages/Inicio";
import SobreNosotros from "./pages/Sobrenosotros";
import MisionVision from "./pages/Misionvision";
import Servicios from "./pages/Servicios";
import Productos from "./pages/Productos";
import Clientes from "./pages/Clientes";
import Galeria from "./pages/Galeria";
import Testimonios from "./pages/Testimonios";
import Contacto from "./pages/Contacto";
import AvisoPrivacidad from "./pages/Avisodeprivacidad";
import TerminosCondiciones from "./pages/Terminosycondiciones";
import Administracion from "./pages/Administracion";

import "./App.css";

const seccionesValidas = [
  "inicio",
  "nosotros",
  "mision-vision",
  "servicios",
  "productos",
  "clientes",
  "galeria",
  "testimonios",
  "contacto",
  "aviso-privacidad",
  "terminos-condiciones",
  "administracion"
];

function obtenerSeccion() {
  const hash = window.location.hash.replace("#", "");

  return seccionesValidas.includes(hash) ? hash : "inicio";
}

function App() {
  const [seccionActiva, setSeccionActiva] = useState(obtenerSeccion);

  useEffect(() => {
    const cambiarPorHistorial = () => {
      setSeccionActiva(obtenerSeccion());
      window.scrollTo(0, 0);
    };

    window.addEventListener("popstate", cambiarPorHistorial);

    return () => {
      window.removeEventListener("popstate", cambiarPorHistorial);
    };
  }, []);

  const cambiarSeccion = (id) => {
    setSeccionActiva(id);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <EfectoTactil />

      <Header
        seccionActiva={seccionActiva}
        cambiarSeccion={cambiarSeccion}
      />

      <main>
        {/* INICIO */}
        <div className={`vista-seccion ${
          seccionActiva === "inicio" ? "visible" : "oculta"
        }`}>
          <Inicio />
        </div>

        {/* DEMÁS SECCIONES */}
        <div className="otras-secciones">
          <FondoGalaxia tipo="dorado" />

          <div className="contenido-galaxia">

            <div className={`vista-seccion ${
              seccionActiva === "nosotros" ? "visible" : "oculta"
            }`}>
              <SobreNosotros />
            </div>

            <div className={`vista-seccion ${
              seccionActiva === "mision-vision" ? "visible" : "oculta"
            }`}>
              <MisionVision />
            </div>

            <div className={`vista-seccion ${
              seccionActiva === "servicios" ? "visible" : "oculta"
            }`}>
              <Servicios />
            </div>

            <div className={`vista-seccion ${
              seccionActiva === "productos" ? "visible" : "oculta"
            }`}>
              <Productos />
            </div>

            <div className={`vista-seccion ${
              seccionActiva === "clientes" ? "visible" : "oculta"
            }`}>
              <Clientes />
            </div>

            <div className={`vista-seccion ${
              seccionActiva === "galeria" ? "visible" : "oculta"
            }`}>
              <Galeria />
            </div>

            <div className={`vista-seccion ${
              seccionActiva === "testimonios" ? "visible" : "oculta"
            }`}>
              <Testimonios />
            </div>

            <div className={`vista-seccion ${
              seccionActiva === "contacto" ? "visible" : "oculta"
            }`}>
              <Contacto />
            </div>

            <div className={`vista-seccion ${
              seccionActiva === "aviso-privacidad" ? "visible" : "oculta"
            }`}>
              <AvisoPrivacidad />
            </div>

            <div className={`vista-seccion ${
              seccionActiva === "terminos-condiciones" ? "visible" : "oculta"
            }`}>
              <TerminosCondiciones />
            </div>

            <div className={`vista-seccion ${
              seccionActiva === "administracion" ? "visible" : "oculta"
            }`}>
              <Administracion />
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default App;
