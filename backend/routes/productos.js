const express = require("express");
const router = express.Router();

const multer = require("multer");
const path = require("path");

// Configuración de Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    const nombre =
      Date.now() + path.extname(file.originalname);

    cb(null, nombre);
  },
});

const upload = multer({ storage });

// Importa el controlador
const {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} = require("../controllers/productosController");

// CRUD
router.get("/productos", obtenerProductos);

router.post(
  "/productos",
  upload.single("imagen"),
  crearProducto
);

router.put(
  "/productos/:id",
  upload.single("imagen"),
  actualizarProducto
);

router.delete("/productos/:id", eliminarProducto);

module.exports = router;
