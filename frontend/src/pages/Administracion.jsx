
import { useEffect, useState } from "react";
import Calendario from "../components/Calendario";

const API = "https://mi-perfumeria-dinamica.onrender.com/api";

export default function Administracion() {
  const [pestana, setPestana] = useState("productos");

  const [busqueda, setBusqueda] = useState("");
  const [busquedaAplicada, setBusquedaAplicada] = useState("");
  const [tipoBusqueda, setTipoBusqueda] = useState("id");
  const [busquedaActiva, setBusquedaActiva] = useState(false);

  const [productos, setProductos] = useState([]);
  const [clientes, setClientes] = useState([]);

  const [formulario, setFormulario] = useState({
    nombre: "",
    dato: "",
    extra: "",
    precio: "",
    fecha: ""
  });

  const [editando, setEditando] = useState(null);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  // CARGAR REGISTROS
  const cargarRegistros = async () => {
    setCargando(true);
    setError("");

    try {
      const respuesta = await fetch(`${API}/${pestana}`);

      if (!respuesta.ok) {
        throw new Error("No se pudieron consultar los registros");
      }

      const datos = await respuesta.json();

      if (pestana === "productos") {
        setProductos(
          datos.map((item) => ({
            id: item.id,
            nombre: item.marca,
            dato: item.aroma || "",
            extra: item.tamano || "",
            precio: item.precio ?? ""
          }))
        );
      } else {
        setClientes(
          datos.map((item) => ({
            id: item.id,
            nombre: item.nombre,
            dato: item.correo || "",
            extra: item.telefono || "",
            fecha: item.fecha_registro
              ? String(item.fecha_registro).slice(0, 10)
              : ""
          }))
        );
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarRegistros();
  }, [pestana]);

  // REGISTROS SIN ORDENAMIENTO ADICIONAL
  const registros =
    pestana === "productos" ? productos : clientes;

  // FILTRAR RESULTADOS
  const resultados = registros.filter((item) => {
    const termino = busquedaAplicada.trim().toLowerCase();

    if (!termino) return true;

    if (tipoBusqueda === "id") {
      return String(item.id) === termino;
    }

    return String(item.nombre)
      .toLowerCase()
      .includes(termino);
  });

  // ACTUALIZAR CAMPOS
  const actualizarCampo = (campo, valor) => {
    setFormulario((anterior) => ({
      ...anterior,
      [campo]: valor
    }));
  };

  // CANCELAR FORMULARIO
  const cancelar = () => {
    setFormulario({
      nombre: "",
      dato: "",
      extra: "",
      precio: "",
      fecha: ""
    });

    setEditando(null);
  };

  // GUARDAR REGISTRO
  const guardar = async (e) => {
    e.preventDefault();

    if (!formulario.nombre.trim()) return;

    setError("");

    let datos;

    if (pestana === "productos") {
      datos = {
        marca: formulario.nombre,
        aroma: formulario.dato,
        tamano: formulario.extra,
        precio: formulario.precio || null
      };
    } else {
      datos = {
        nombre: formulario.nombre,
        correo: formulario.dato,
        telefono: formulario.extra,
        fecha_registro: formulario.fecha || null
      };
    }

    try {
      const respuesta = await fetch(
        editando !== null
          ? `${API}/${pestana}/${editando}`
          : `${API}/${pestana}`,
        {
          method: editando !== null ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(datos)
        }
      );

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje || "No se pudo guardar el registro"
        );
      }

      cancelar();
      await cargarRegistros();

    } catch (error) {
      setError(error.message);
    }
  };

  // MODIFICAR REGISTRO
  const modificar = (item) => {
    setFormulario({
      nombre: item.nombre,
      dato: item.dato,
      extra: item.extra,
      precio: item.precio || "",
      fecha: item.fecha || ""
    });

    setEditando(item.id);
    setBusquedaActiva(false);
  };

  // ELIMINAR REGISTRO
  const eliminar = async (id) => {
    if (!window.confirm("¿Deseas eliminar este registro?")) {
      return;
    }

    setError("");

    try {
      const respuesta = await fetch(
        `${API}/${pestana}/${id}`,
        {
          method: "DELETE"
        }
      );

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje || "No se pudo eliminar el registro"
        );
      }

      if (editando === id) {
        cancelar();
      }

      await cargarRegistros();

    } catch (error) {
      setError(error.message);
    }
  };

  // CAMBIAR PESTAÑA
  const cambiarPestana = (nuevaPestana) => {
    setPestana(nuevaPestana);
    cancelar();
    setBusqueda("");
    setBusquedaAplicada("");
    setTipoBusqueda("id");
    setBusquedaActiva(false);
  };

  // LIMPIAR BÚSQUEDA
  const limpiarBusqueda = () => {
    setBusqueda("");
    setBusquedaAplicada("");
    setBusquedaActiva(false);
  };

  return (
    <section id="administracion" className="administracion">

      <div className="admin-contenido">

        <span className="admin-subtitulo">
          AROMA DE LUNA
        </span>

        <h2>Panel de Administración</h2>

        <p className="admin-descripcion">
          Gestiona tus productos y clientes desde un solo lugar.
        </p>

        {/* PESTAÑAS */}
        <div className="admin-pestanas">

          <button
            type="button"
            className={pestana === "productos" ? "activo" : ""}
            onClick={() => cambiarPestana("productos")}
          >
            Productos
          </button>

          <button
            type="button"
            className={pestana === "clientes" ? "activo" : ""}
            onClick={() => cambiarPestana("clientes")}
          >
            Clientes
          </button>

        </div>

        <h3 className="admin-titulo-seccion">
          {pestana === "productos"
            ? "Administrar productos"
            : "Administrar clientes"}
        </h3>

        {/* BUSCADOR */}
        <div className="admin-buscador-contenedor">

          <label className="admin-etiqueta">
            Buscar registros por:
          </label>

          <div className="admin-opciones-busqueda">

            <button
              type="button"
              className={tipoBusqueda === "id" ? "seleccionado" : ""}
              onClick={() => {
                setTipoBusqueda("id");
                limpiarBusqueda();
              }}
            >
              Buscar por ID
            </button>

            <button
              type="button"
              className={tipoBusqueda === "nombre" ? "seleccionado" : ""}
              onClick={() => {
                setTipoBusqueda("nombre");
                limpiarBusqueda();
              }}
            >
              Buscar por nombre
            </button>

          </div>

          <form
            className="admin-busqueda-form"
            onSubmit={(e) => {
              e.preventDefault();
              setBusquedaAplicada(busqueda);
              setBusquedaActiva(true);
            }}
          >

            <input
              type="text"
              className="admin-busqueda"
              placeholder={
                tipoBusqueda === "id"
                  ? "Escribe el ID que deseas encontrar..."
                  : "Escribe el nombre que deseas encontrar..."
              }
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />

            <button
              type="submit"
              className="admin-btn-buscar"
            >
              ✦ Buscar
            </button>

            <button
              type="button"
              className="admin-btn-limpiar"
              onClick={limpiarBusqueda}
            >
              Limpiar
            </button>

          </form>

          <span className="admin-total">
            Registros encontrados: {resultados.length}
          </span>

        </div>

        {/* MENSAJES */}
        {error && (
          <p className="admin-error" role="alert">
            {error}
          </p>
        )}

        {cargando && (
          <p className="admin-cargando">
            Consultando registros...
          </p>
        )}

        {/* FORMULARIO PARA AGREGAR O MODIFICAR */}
        {!busquedaActiva && (
          <div className="admin-formulario-contenedor">

            <h3>
              {editando !== null
                ? "Modificar registro"
                : "Agregar nuevo registro"}
            </h3>

            <form
              className="admin-formulario"
              onSubmit={guardar}
            >

              <input
                type="text"
                placeholder={
                  pestana === "productos"
                    ? "Marca"
                    : "Nombre del cliente"
                }
                value={formulario.nombre}
                onChange={(e) =>
                  actualizarCampo("nombre", e.target.value)
                }
                required
              />

              <input
                type="text"
                placeholder={
                  pestana === "productos"
                    ? "Aroma"
                    : "Correo electrónico"
                }
                value={formulario.dato}
                onChange={(e) =>
                  actualizarCampo("dato", e.target.value)
                }
              />

              <input
                type="text"
                placeholder={
                  pestana === "productos"
                    ? "Tamaño (ml)"
                    : "Teléfono"
                }
                value={formulario.extra}
                onChange={(e) =>
                  actualizarCampo("extra", e.target.value)
                }
              />

              {pestana === "productos" ? (
                <input
                  type="number"
                  placeholder="Precio"
                  min="0"
                  step="0.01"
                  value={formulario.precio}
                  onChange={(e) =>
                    actualizarCampo("precio", e.target.value)
                  }
                />
              ) : (
                <Calendario
                  value={formulario.fecha}
                  onChange={(fecha) =>
                  setFormulario({
                   ...formulario,
                    fecha: fecha
              })
               }
                />
              )}

              <div className="admin-botones-formulario">

                <button
                  type="submit"
                  disabled={cargando}
                  className="admin-btn-guardar"
                >
                  {editando !== null
                    ? "Guardar cambios"
                    : "Agregar registro"}
                </button>

                {editando !== null && (
                  <button
                    type="button"
                    onClick={cancelar}
                    className="admin-btn-cancelar"
                  >
                    Cancelar
                  </button>
                )}

              </div>

            </form>

          </div>
        )}

        {/* TABLA */}
        <div className="admin-tabla-contenedor">

          <table className="admin-tabla">

            <thead>
              <tr>

                <th>ID</th>

                <th>
                  {pestana === "productos"
                    ? "Marca"
                    : "Nombre"}
                </th>

                <th>
                  {pestana === "productos"
                    ? "Aroma"
                    : "Correo"}
                </th>

                <th>
                  {pestana === "productos"
                    ? "Tamaño"
                    : "Teléfono"}
                </th>

                <th>
                  {pestana === "productos"
                    ? "Precio"
                    : "Fecha de registro"}
                </th>

                <th>Acciones</th>

              </tr>
            </thead>

            <tbody>

              {resultados.map((item) => (
                <tr key={item.id}>

                  <td className="admin-id">
                    #{item.id}
                  </td>

                  <td>{item.nombre}</td>

                  <td>{item.dato}</td>

                  <td>{item.extra}</td>

                  <td>
                    {pestana === "productos"
                      ? `$${item.precio}`
                      : item.fecha}
                  </td>

                  <td className="admin-acciones">

                    <button
                      type="button"
                      className="admin-btn-modificar"
                      onClick={() => modificar(item)}
                    >
                      Modificar
                    </button>

                    <button
                      type="button"
                      className="admin-btn-eliminar"
                      onClick={() => eliminar(item.id)}
                    >
                      Eliminar
                    </button>

                  </td>

                </tr>
              ))}

              {!cargando && resultados.length === 0 && (
                <tr>
                  <td colSpan={6} className="admin-sin-registros">
                    No se encontraron registros.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

    </section>
  );
}

