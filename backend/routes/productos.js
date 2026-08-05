// Importa Express
const express = require("express");

// Crea el router
const router = express.Router();

// Importa el controlador
const {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} = require("../controllers/productosController");

// Rutas CRUD
router.get("/productos", obtenerProductos);

router.post("/productos", crearProducto);

router.put("/productos/:id", actualizarProducto);

router.delete("/productos/:id", eliminarProducto);

// Exporta el router
module.exports = router;
