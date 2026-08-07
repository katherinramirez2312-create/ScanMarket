const conexion = require("../config/db");

// Obtener productos
const obtenerProductos = (req, res) => {

  const sql = "SELECT * FROM productos";

  conexion.query(sql, (error, resultados) => {

    if (error) {
      return res.status(500).json({
        mensaje: "Error al obtener productos",
      });
    }

    res.json(resultados);

  });

};

// Crear producto
const crearProducto = (req, res) => {

  const { codigo, nombre, precio, disponibilidad } = req.body;

  const imagen = req.file ? req.file.filename : null;

  const sql = `
    INSERT INTO productos
    (codigo, nombre, precio, disponibilidad, imagen)
    VALUES (?, ?, ?, ?, ?)
  `;

  conexion.query(
    sql,
    [codigo, nombre, precio, disponibilidad, imagen],
    (error, resultado) => {

      if (error) {
        console.log(error);

        return res.status(500).json({
          mensaje: "Error al crear el producto",
        });
      }

      res.status(201).json({
        mensaje: "Producto creado correctamente",
      });

    }
  );

};

// Actualizar producto
const actualizarProducto = (req, res) => {

  const id = req.params.id;

  const { codigo, nombre, precio, disponibilidad } = req.body;

  if (req.file) {

    const imagen = req.file.filename;

    const sql = `
      UPDATE productos
      SET codigo=?,
          nombre=?,
          precio=?,
          disponibilidad=?,
          imagen=?
      WHERE id=?
    `;

    conexion.query(
      sql,
      [
        codigo,
        nombre,
        precio,
        disponibilidad,
        imagen,
        id,
      ],
      (error) => {

        if (error) {
          return res.status(500).json({
            mensaje: "Error al actualizar",
          });
        }

        res.json({
          mensaje: "Producto actualizado",
        });

      }
    );

  } else {

    const sql = `
      UPDATE productos
      SET codigo=?,
          nombre=?,
          precio=?,
          disponibilidad=?
      WHERE id=?
    `;

    conexion.query(
      sql,
      [
        codigo,
        nombre,
        precio,
        disponibilidad,
        id,
      ],
      (error) => {

        if (error) {
          return res.status(500).json({
            mensaje: "Error al actualizar",
          });
        }

        res.json({
          mensaje: "Producto actualizado",
        });

      }
    );

  }

};

// Eliminar
const eliminarProducto = (req, res) => {

  const sql =
    "DELETE FROM productos WHERE id=?";

  conexion.query(
    sql,
    [req.params.id],
    (error) => {

      if (error) {

        return res.status(500).json({
          mensaje: "Error al eliminar",
        });

      }

      res.json({
        mensaje: "Producto eliminado",
      });

    }
  );

};

module.exports = {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
};


