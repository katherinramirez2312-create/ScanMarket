const express = require("express");

const router = express.Router();

const {
    registro,
    obtenerUsuarios,
    obtenerUsuario,
    actualizarUsuario,
    eliminarUsuario
} = require("../controllers/registroController");

// Obtener todos los usuarios
router.get("/usuarios", obtenerUsuarios);

// Obtener un usuario por ID
router.get("/usuarios/:id", obtenerUsuario);

// Registrar usuario
router.post("/registro", registro);

// Actualizar usuario
router.put("/usuarios/:id", actualizarUsuario);

// Eliminar usuario
router.delete("/usuarios/:id", eliminarUsuario);

module.exports = router;

