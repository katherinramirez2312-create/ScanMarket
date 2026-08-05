const productos = require("../Data/productos");

// Obtener todos los productos
const obtenerProductos = (req, res) => {
  res.status(200).json(productos);
};

// Crear un producto
const crearProducto = (req, res) => {
  const { codigo, nombre, precio, disponibilidad } = req.body;

  const nuevoProducto = {
    id: productos.length + 1,
    codigo,
    nombre,
    precio,
    disponibilidad,
  };

  productos.push(nuevoProducto);

  res.status(201).json({
    mensaje: "Producto creado correctamente",
    producto: nuevoProducto,
  });
};

// Actualizar un producto
const actualizarProducto = (req, res) => {
  const id = parseInt(req.params.id);

  const producto = productos.find((p) => p.id === id);

  if (!producto) {
    return res.status(404).json({
      mensaje: "Producto no encontrado",
    });
  }

  const { codigo, nombre, precio, disponibilidad } = req.body;

  producto.codigo = codigo;
  producto.nombre = nombre;
  producto.precio = precio;
  producto.disponibilidad = disponibilidad;

  res.json({
    mensaje: "Producto actualizado correctamente",
    producto,
  });
};

// Eliminar un producto
const eliminarProducto = (req, res) => {
  const id = parseInt(req.params.id);

  const indice = productos.findIndex((p) => p.id === id);

  if (indice === -1) {
    return res.status(404).json({
      mensaje: "Producto no encontrado",
    });
  }

  productos.splice(indice, 1);

  res.json({
    mensaje: "Producto eliminado correctamente",
  });
};

module.exports = {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
};
