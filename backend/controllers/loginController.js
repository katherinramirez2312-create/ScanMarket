// Controlador encargado de validar el inicio de sesión

const usuarios = require("../data/usuarios");

const login = (req, res) => {

    const { usuario, password } = req.body;

    const usuarioEncontrado = usuarios.find(
        u =>
            u.usuario === usuario &&
            u.password === password
    );

    if (usuarioEncontrado) {

        return res.status(200).json({
            mensaje: "Autenticación satisfactoria"
        });

    }

    res.status(401).json({
        mensaje: "Usuario o contraseña incorrectos"
    });

};

module.exports = {
    login
};

