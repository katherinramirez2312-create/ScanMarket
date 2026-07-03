const express = require("express");

const router = express.Router();

const { registro } = require("../controllers/registroController");

// Ruta para registrar usuarios
router.post("/registro", registro);

module.exports = router;
