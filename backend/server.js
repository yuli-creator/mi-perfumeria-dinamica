
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");

const app = express();

app.use(cors({
  origin: ["http://localhost:5173", "https://aromadeluna.netlify.app"]
}));
app.use(express.json());

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT || 3306),
  ssl: { rejectUnauthorized: false },
  waitForConnections: true,
  connectionLimit: 10
});

// COMPROBAR SERVIDOR
app.get("/", (req, res) => {
  res.send("Backend de Aroma de Luna funcionando");
});

// COMPROBAR MYSQL
app.get("/api/prueba-db", async (req, res) => {
  try {
    const [resultado] = await db.query("SELECT 1 AS conexion");

    res.json({
      mensaje: "Conexión con MySQL correcta",
      resultado: resultado[0]
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      mensaje: "Error al conectar con MySQL"
    });
  }
});

// ===============================
// PRODUCTOS
// ===============================

// Consultar productos
app.get("/api/productos", async (req, res) => {
  try {
    const [filas] = await db.query("SELECT * FROM productos");
    res.json(filas);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      mensaje: "Error al consultar productos"
    });
  }
});

// Agregar producto
app.post("/api/productos", async (req, res) => {
  try {
    const { marca, aroma, tamano, precio } = req.body;

    if (!marca || !marca.trim()) {
      return res.status(400).json({
        mensaje: "La marca es obligatoria"
      });
    }

    const [resultado] = await db.query(
      "INSERT INTO productos (marca, aroma, tamano, precio) VALUES (?, ?, ?, ?)",
      [marca.trim(), aroma || null, tamano || null, precio || null]
    );

    res.status(201).json({
      mensaje: "Producto agregado correctamente",
      id: resultado.insertId
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      mensaje: "Error al agregar producto"
    });
  }
});

// Modificar producto
app.put("/api/productos/:id", async (req, res) => {
  try {
    const { marca, aroma, tamano, precio } = req.body;

    const [resultado] = await db.query(
      "UPDATE productos SET marca=?, aroma=?, tamano=?, precio=? WHERE id=?",
      [marca, aroma || null, tamano || null, precio || null, req.params.id]
    );

    res.json({
      mensaje: "Producto actualizado",
      cambios: resultado.affectedRows
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      mensaje: "Error al modificar producto"
    });
  }
});

// Eliminar producto
app.delete("/api/productos/:id", async (req, res) => {
  try {
    await db.query(
      "DELETE FROM productos WHERE id=?",
      [req.params.id]
    );

    res.json({
      mensaje: "Producto eliminado correctamente"
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      mensaje: "Error al eliminar producto"
    });
  }
});

// ===============================
// CLIENTES
// ===============================

// Consultar clientes
app.get("/api/clientes", async (req, res) => {
  try {
    const [filas] = await db.query("SELECT * FROM clientes");
    res.json(filas);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      mensaje: "Error al consultar clientes"
    });
  }
});

// Agregar cliente
app.post("/api/clientes", async (req, res) => {
  try {
    const { nombre, correo, telefono, fecha_registro } = req.body;

    if (!nombre || !nombre.trim()) {
      return res.status(400).json({
        mensaje: "El nombre es obligatorio"
      });
    }

    const [resultado] = await db.query(
      "INSERT INTO clientes (nombre, correo, telefono, fecha_registro) VALUES (?, ?, ?, ?)",
      [nombre.trim(), correo || null, telefono || null, fecha_registro || null]
    );

    res.status(201).json({
      mensaje: "Cliente agregado correctamente",
      id: resultado.insertId
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      mensaje: "Error al agregar cliente"
    });
  }
});

// Modificar cliente
app.put("/api/clientes/:id", async (req, res) => {
  try {
    const { nombre, correo, telefono, fecha_registro } = req.body;

    const [resultado] = await db.query(
      "UPDATE clientes SET nombre=?, correo=?, telefono=?, fecha_registro=? WHERE id=?",
      [nombre, correo || null, telefono || null, fecha_registro || null, req.params.id]
    );

    res.json({
      mensaje: "Cliente actualizado",
      cambios: resultado.affectedRows
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      mensaje: "Error al modificar cliente"
    });
  }
});

// Eliminar cliente
app.delete("/api/clientes/:id", async (req, res) => {
  try {
    await db.query(
      "DELETE FROM clientes WHERE id=?",
      [req.params.id]
    );

    res.json({
      mensaje: "Cliente eliminado correctamente"
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      mensaje: "Error al eliminar cliente"
    });
  }
});

// ===============================
// INICIAR SERVIDOR
// ===============================

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
