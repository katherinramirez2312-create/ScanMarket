// Importa Express
const express = require("express");

// Crea el enrutador
const router = express.Router();

// Importa el controlador
const { login } = require("../controllers/loginController");

// Ruta para iniciar sesión
router.post("/login", login);

// Exporta el router
module.exports = router;
