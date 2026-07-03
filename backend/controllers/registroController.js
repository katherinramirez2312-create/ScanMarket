// Controlador encargado del registro de usuarios

const usuarios = require("../data/usuarios");

const registro = (req, res) => {

    const { usuario, password } = req.body;

    if (!usuario || !password) {
        return res.status(400).json({
            mensaje: "Debe ingresar usuario y contraseña"
        });
    }

    // Verifica si el usuario ya existe
    const existe = usuarios.find(
        u => u.usuario === usuario
    );

    if (existe) {
        return res.status(400).json({
            mensaje: "El usuario ya existe"
        });
    }

    // Guarda el nuevo usuario
    usuarios.push({
        usuario,
        password
    });

    res.status(201).json({
        mensaje: "Usuario registrado correctamente"
    });

};

module.exports = {
    registro
};
