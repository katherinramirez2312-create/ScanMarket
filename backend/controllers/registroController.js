// Controlador encargado del registro de usuarios

const usuarios = require("../Data/usuarios");

// Registrar usuario
const registro = (req, res) => {
    const { usuario, password } = req.body;

    if (!usuario || !password) {
        return res.status(400).json({
            mensaje: "Debe ingresar usuario y contraseña"
        });
    }

    const existe = usuarios.find(u => u.usuario === usuario);

    if (existe) {
        return res.status(400).json({
            mensaje: "El usuario ya existe"
        });
    }

    usuarios.push({
        id: usuarios.length + 1,
        usuario,
        password
    });

    res.status(201).json({
        mensaje: "Usuario registrado correctamente"
    });
};

// Obtener todos los usuarios
const obtenerUsuarios = (req, res) => {
    res.json(usuarios);
};

// Obtener un usuario por ID
const obtenerUsuario = (req, res) => {
    const id = parseInt(req.params.id);

    const usuario = usuarios.find(u => u.id === id);

    if (!usuario) {
        return res.status(404).json({
            mensaje: "Usuario no encontrado"
        });
    }

    res.json(usuario);
};

// Actualizar usuario
const actualizarUsuario = (req, res) => {
    const id = parseInt(req.params.id);

    const usuario = usuarios.find(u => u.id === id);

    if (!usuario) {
        return res.status(404).json({
            mensaje: "Usuario no encontrado"
        });
    }

    usuario.usuario = req.body.usuario || usuario.usuario;
    usuario.password = req.body.password || usuario.password;

    res.json({
        mensaje: "Usuario actualizado correctamente",
        usuario
    });
};

// Eliminar usuario
const eliminarUsuario = (req, res) => {
    const id = parseInt(req.params.id);

    const indice = usuarios.findIndex(u => u.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensaje: "Usuario no encontrado"
        });
    }

    usuarios.splice(indice, 1);

    res.json({
        mensaje: "Usuario eliminado correctamente"
    });
};

module.exports = {
    registro,
    obtenerUsuarios,
    obtenerUsuario,
    actualizarUsuario,
    eliminarUsuario
};

