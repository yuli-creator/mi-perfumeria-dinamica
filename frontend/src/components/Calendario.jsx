
import { useState } from "react";
import "./Calendario.css";

export default function Calendario({ value, onChange }) {
  const hoy = new Date();

  const fechaInicial = value
    ? new Date(`${value}T12:00:00`)
    : hoy;

  const [abierto, setAbierto] = useState(false);
  const [mes, setMes] = useState(fechaInicial.getMonth());
  const [anio, setAnio] = useState(fechaInicial.getFullYear());

  const nombresMeses = [
    "Enero", "Febrero", "Marzo", "Abril",
    "Mayo", "Junio", "Julio", "Agosto",
    "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];

  const diasSemana = ["L", "M", "M", "J", "V", "S", "D"];

  const primerDia = (new Date(anio, mes, 1).getDay() + 6) % 7;
  const diasMes = new Date(anio, mes + 1, 0).getDate();

  const cambiarMes = (cantidad) => {
    const nuevaFecha = new Date(anio, mes + cantidad, 1);
    setMes(nuevaFecha.getMonth());
    setAnio(nuevaFecha.getFullYear());
  };

  const seleccionarDia = (dia) => {
    const fecha = [
      anio,
      String(mes + 1).padStart(2, "0"),
      String(dia).padStart(2, "0")
    ].join("-");

    onChange(fecha);
    setAbierto(false);
  };

  const seleccionarHoy = () => {
    const fecha = new Date();

    const hoyISO = [
      fecha.getFullYear(),
      String(fecha.getMonth() + 1).padStart(2, "0"),
      String(fecha.getDate()).padStart(2, "0")
    ].join("-");

    setMes(fecha.getMonth());
    setAnio(fecha.getFullYear());
    onChange(hoyISO);
    setAbierto(false);
  };

  const partesFecha = value ? value.split("-") : [];

  const diaSeleccionado = Number(partesFecha[2]);
  const mesSeleccionado = Number(partesFecha[1]) - 1;
  const anioSeleccionado = Number(partesFecha[0]);

  return (
    <div className="calendario-contenedor">
      <button
        type="button"
        className="calendario-campo"
        onClick={() => setAbierto(!abierto)}
      >
        <span>
          {value
            ? `${partesFecha[2]}/${partesFecha[1]}/${partesFecha[0]}`
            : "Selecciona una fecha"}
        </span>

        <span className="calendario-icono">▦</span>
      </button>

      {abierto && (
        <div className="calendario-panel">

          <div className="calendario-encabezado">
            <button
              type="button"
              onClick={() => cambiarMes(-1)}
            >
              ‹
            </button>

            <div>
              <strong>{nombresMeses[mes]}</strong>
              <span>{anio}</span>
            </div>

            <button
              type="button"
              onClick={() => cambiarMes(1)}
            >
              ›
            </button>
          </div>

          <div className="calendario-dias-semana">
            {diasSemana.map((dia, i) => (
              <span key={i}>{dia}</span>
            ))}
          </div>

          <div className="calendario-dias">
            {Array.from({ length: primerDia }).map((_, i) => (
              <span key={`vacio-${i}`} />
            ))}

            {Array.from({ length: diasMes }, (_, i) => i + 1).map((dia) => {
              const seleccionado =
                dia === diaSeleccionado &&
                mes === mesSeleccionado &&
                anio === anioSeleccionado;

              const esHoy =
                dia === hoy.getDate() &&
                mes === hoy.getMonth() &&
                anio === hoy.getFullYear();

              return (
                <button
                  type="button"
                  key={dia}
                  className={[
                    seleccionado ? "seleccionado" : "",
                    esHoy ? "es-hoy" : ""
                  ].join(" ")}
                  onClick={() => seleccionarDia(dia)}
                >
                  {dia}
                </button>
              );
            })}
          </div>

          <div className="calendario-pie">
            <button type="button" onClick={seleccionarHoy}>
              Hoy
            </button>

            <button
              type="button"
              onClick={() => setAbierto(false)}
            >
              Cerrar
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
