const conexion = require("../config/db");

// Obtener todos los productos
const obtenerProductos = (req, res) => {

  const sql = "SELECT * FROM productos";

  conexion.query(sql, (error, resultados) => {

    if (error) {
      return res.status(500).json({
        mensaje: "Error al obtener los productos",
      });
    }

    res.status(200).json(resultados);

  });

};

// Crear producto
const crearProducto = (req, res) => {

  const { codigo, nombre, precio, disponibilidad } = req.body;

  const sql =
    "INSERT INTO productos (codigo, nombre, precio, disponibilidad) VALUES (?, ?, ?, ?)";

  conexion.query(
    sql,
    [codigo, nombre, precio, disponibilidad],
    (error, resultado) => {

      if (error) {
        return res.status(500).json({
          mensaje: "Error al crear el producto",
        });
      }

      res.status(201).json({
        mensaje: "Producto creado correctamente",
        id: resultado.insertId,
      });

    }
  );

};

// Actualizar producto
const actualizarProducto = (req, res) => {

  const id = req.params.id;

  const { codigo, nombre, precio, disponibilidad } = req.body;

  const sql =
    "UPDATE productos SET codigo=?, nombre=?, precio=?, disponibilidad=? WHERE id=?";

  conexion.query(
    sql,
    [codigo, nombre, precio, disponibilidad, id],
    (error) => {

      if (error) {
        return res.status(500).json({
          mensaje: "Error al actualizar el producto",
        });
      }

      res.json({
        mensaje: "Producto actualizado correctamente",
      });

    }
  );

};

// Eliminar producto
const eliminarProducto = (req, res) => {

  const id = req.params.id;

  const sql = "DELETE FROM productos WHERE id=?";

  conexion.query(sql, [id], (error) => {

    if (error) {
      return res.status(500).json({
        mensaje: "Error al eliminar el producto",
      });
    }

    res.json({
      mensaje: "Producto eliminado correctamente",
    });

  });

};

module.exports = {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
};

